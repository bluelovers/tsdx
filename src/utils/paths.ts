import { realpathSync } from 'fs-extra';
import { relative, resolve } from 'upath2';

/**
 * 以專案根目錄 (App Directory) 為基準建立路徑解析函式；
 * 未指定 `cwd` 時改用 `process.cwd()`
 *
 * `resolveApp()` 回傳絕對路徑、`relativeApp()` 回傳相對路徑；
 * 兩者回傳型別皆為輸入的字面型別 (Literal Type)，而非一般 `string`
 */
export function _makeAppDirectoryFn(cwd?: string)
{
	cwd ??= process.cwd()

	/**
	 * 將專案資料夾中的 symlink (Symbolic Link) 解析為真實路徑：
	 * https://github.com/facebookincubator/create-react-app/issues/637
	 */
	const appDirectory = realpathSync(cwd);

	return {
		appDirectory,
		resolveApp<S extends string>(relativePath: S)
		{
			return resolve(appDirectory, relativePath) as S;
		},
		relativeApp<S extends string>(relativePath: S)
		{
			return relative(appDirectory, relativePath) as S;
		}
	} as const
}

/**
 * 建立專案路徑表 (Path Map)；所有值皆為以 `appDirectory` 為基準解析出的絕對路徑
 */
export function _makeAppPathsCore(cwd?: string)
{
	const {
		resolveApp,
		relativeApp,
	} = _makeAppDirectoryFn(cwd);

	return {
		resolveApp,
		relativeApp,
		paths: {
			appPackageJson: resolveApp('package.json'),
			tsconfigJson: resolveApp('tsconfig.json'),
			testsSetup: resolveApp('test/setupTests.ts'),
			appRoot: resolveApp('.'),
			appSrc: resolveApp('src'),
			appErrorsJson: resolveApp('errors/codes.json'),
			appErrors: resolveApp('errors'),
			appDist: resolveApp('dist'),
			appConfig: resolveApp('tsdx.config'),
			jestConfig: resolveApp('jest.config.js'),
			progressEstimatorCache: resolveApp('node_modules/.cache/.progress-estimator'),
		} as const,
	} as const
}

export type IAppPaths = ReturnType<typeof _makeAppPathsCore>["paths"];
