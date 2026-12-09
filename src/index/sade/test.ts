import { prog } from './_';
import { createJestConfig, JestConfigOptions } from '../../createJestConfig';
import { dirname, isAbsolute } from 'path';
import { paths, resolveApp } from '../../app-constants';
import { appPackageJson } from '../appPackageJson-app';
import { pathExists } from 'fs-extra';
import { runCLI as jestRun } from 'jest';
import { mixinJestConfig } from '@bluelovers/jest-config';
import { normalizeOpts } from '../normalizeOpts';
import { EnumTsdxFormat } from '@ts-type/tsdx-extensions-by-format';
import { BuildOpts } from '../../types';
import { createBuildConfigs } from '../../createBuildConfigs';

/**
 * jest 的 testMatch 會對絕對路徑比對，裸寫 `test/e2e/foo.test.ts` 永遠匹配不到；
 * 統一補上 `<rootDir>/`，讓 CLI 可直接貼專案內相對路徑。
 */
function normalizeTestMatchEntries(entries: string[]): string[]
{
	return entries
		.map(entry => entry.trim())
		.filter(Boolean)
		.map((entry) =>
		{
			// 已帶 jest token、glob 起首或絕對路徑者維持原樣
			if (entry.startsWith('<') || entry.startsWith('**') || isAbsolute(entry))
			{
				return entry;
			}

			return `<rootDir>/${entry.replace(/^\.\//, '')}`;
		});
}

function normalizeTestMatch(value?: string): string[]
{
	return normalizeTestMatchEntries((value ?? '').split(','));
}

/**
 * sade 未支援可變數個 positional 參數，故自行從 argv 拆出路徑：
 * 略過命令名、選項本身與其佔用的值，`--` 之後一律視為路徑。
 */
function collectTestPaths(argv: string[]): string[]
{
	const args = argv[0] === 'test' ? argv.slice(1) : argv;
	const valueOptions = new Set([
		'--target',
		'--format',
		'--tsconfig',
		'--jestconfig',
		'--testmatch',
	]);
	const result: string[] = [];

	for (let i = 0; i < args.length; i++)
	{
		const arg = args[i];

		if (arg === '--')
		{
			result.push(...args.slice(i + 1));
			break;
		}

		if (arg.startsWith('-'))
		{
			// `--flag=value` 已自帶值；只有獨立的 `--flag value` 才消耗下一個參數
			if (!arg.includes('=') && valueOptions.has(arg))
			{
				i++;
			}

			continue;
		}

		result.push(arg);
	}

	return result;
}

prog
	.command('test')
	.describe('Run jest test runner. Passes through all flags directly to Jest')
	.option('--target', 'Specify your target environment', 'node')
	.example('build --target node')
	.option('--format', 'Specify module format(s)', EnumTsdxFormat.esm)
	.example('build --format esm')
	.option('--tsconfig', 'Specify custom tsconfig path')
	.example('test --tsconfig ./tsconfig.foo.json')
	.option('--jestconfig', 'Specify custom jest.config path')
	.example('test --jestconfig ./jest.config.js')
	.option('--testmatch', 'Comma-separated jest testMatch glob(s)')
	.example('test --testmatch test/e2e/tsdx-build-default.test.ts')
	.example('test test/e2e/tsdx-build-default.test.ts test/a.test.ts')
	.action(async (dirtyOpts: {
		jestconfig?: string,
		testmatch?: string,
	} & Pick<BuildOpts, 'format' | 'target' | 'tsconfig'>) =>
	{
		// Do this as the first thing so that any code reading it knows the right env.
		process.env.BABEL_ENV = 'test';
		process.env.NODE_ENV = 'test';
		// Makes the script crash on unhandled rejections instead of silently
		// ignoring them. In the future, promise rejections that are not handled will
		// terminate the Node.js process with a non-zero exit code.
		process.on('unhandledRejection', err =>
		{
			throw err;
		});

		const opts = await normalizeOpts(dirtyOpts);

		const buildConfigs = await createBuildConfigs(opts).then(ls => ls[0]);

		const argv = process.argv.slice(2);
		let jestConfig: JestConfigOptions = {
			...createJestConfig({
					rootDir: opts.jestconfig ? dirname(opts.jestconfig) : paths.appRoot,
					paths,
				}, buildConfigs
			),
			...appPackageJson.jest,
			passWithNoTests: true,
		};

		// Allow overriding with jest.config
		const defaultPathExists = await pathExists(paths.jestConfig);
		if (opts.jestconfig || defaultPathExists)
		{
			const jestConfigPath = resolveApp(opts.jestconfig || paths.jestConfig);

			console.log(`jestConfigPath:`, jestConfigPath);

			const jestConfigContents: JestConfigOptions = require(jestConfigPath);
			jestConfig = { ...jestConfig, ...jestConfigContents };
		}

//		console.dir(jestConfig, {
//			colors: true,
//		});

		// if custom path, delete the arg as it's already been merged
		if (opts.jestconfig)
		{
			let configIndex = argv.indexOf('--jestconfig');
			if (configIndex !== -1)
			{
				// case of "--config path", delete both args
				argv.splice(configIndex, 2);
			}
			else
			{
				// case of "--config=path", only one arg to delete
				const configRegex = /--jestconfig=.+/;
				configIndex = argv.findIndex(arg => arg.match(configRegex));
				if (configIndex !== -1)
				{
					argv.splice(configIndex, 1);
				}
			}
		}

		// 位置參數與 --testmatch 皆視為待測路徑；都未指定時不覆寫，
		// 交由 jest.config / package.json.jest 與 jest 內建 testMatch 決定
		const testMatch = [
			...normalizeTestMatch(opts.testmatch ?? dirtyOpts.testmatch),
			...normalizeTestMatchEntries(collectTestPaths(argv)),
		];

		if (testMatch.length)
		{
			jestConfig.testMatch = testMatch;
		}

		jestConfig = mixinJestConfig(jestConfig, true);
		delete jestConfig['testURL'];
//		console.log(`mixinJestConfig`)
		console.dir({
			jestConfig,
			buildConfigs,
			testMatch,
			testMatch2: jestConfig.testMatch,
		}, {
			colors: true,
			depth: 4,
		});

		argv.push(
			'--config',
			JSON.stringify(jestConfig)
		);

		// process.exit(0);

		//const [, ...argsToPassToJestCli] = argv;
		// @ts-ignore
		return jestRun({
			// @ts-ignore
			config: jestConfig,
			...jestConfig,
			debug: true,
		}, [paths.appRoot]);
	});
