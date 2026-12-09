import { type BundlerConfig } from 'dts-bundle-generator/config-schema';
import { paths, relativeApp, resolveApp } from '../app-constants';
import { handleTsconfigPath } from '../utils/ts-app';
import { readJSONSync } from 'fs-extra';
import { generateDtsBundle } from 'dts-bundle-generator';
import { sys as tsSys } from 'typescript';
import { type ICliDtsBundleGeneratorConfig } from './rollupDtsBundleGenerator';
// @ts-ignore
import { normalizeBundlerConfig, cliArgumentsEntryPointConfig, cliArgumentsCompilationOptions } from 'dts-bundle-generator/dist/config-file/normalize-config';

export function handleDtsBundleGeneratorConfig(entries: string | string[], opts: ICliDtsBundleGeneratorConfig = {})
{
	const appPackageJson = readJSONSync(paths.appPackageJson);
	let { outputFile } = opts;
	outputFile ??= appPackageJson.types ?? appPackageJson.typings ?? `${opts.declarationDir || 'dist'}/index.d.ts`;

	entries = [entries ?? 'src/index.ts'].flat();

	return normalizeBundlerConfig({
		entries: entries.map(inputFile => cliArgumentsEntryPointConfig(opts as any, {
			filePath: resolveApp(inputFile),
			outFile: resolveApp(outputFile),
		})),
		compilationOptions: cliArgumentsCompilationOptions(opts as any, {
			preferredConfigPath: handleTsconfigPath({
				tsconfig: opts['project'],
			}).tsconfigPath,
		}),
	}) as BundlerConfig
}

export function tsdxDtsBundleGenerator(entries: string | string[], opts: ICliDtsBundleGeneratorConfig = {})
{
	const bundlerConfig = handleDtsBundleGeneratorConfig(entries, opts);

	console.dir(bundlerConfig, {
		depth: null,
	});

	const result = generateDtsBundle(bundlerConfig.entries, bundlerConfig.compilationOptions)
		.map((generatedDts, i) => {
			const entry = bundlerConfig.entries[i];

			console.log(`Writing ${relativeApp(entry.filePath)} -> ${relativeApp(entry.outFile)}`);

			tsSys.writeFile(entry.outFile, generatedDts);

			return generatedDts
		})
	;

	return {
		...bundlerConfig,
		result,
	}
}
