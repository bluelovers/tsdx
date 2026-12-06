import { readJsonSync } from 'fs-extra';
import { getCurrentTsconfig } from 'get-current-tsconfig';
import { paths } from './constants';
import { PackageJson } from './types';

/**
 * `babel-plugin-module-resolver` 的選項
 */
export interface IBabelModuleResolverOptions
{
	name: 'babel-plugin-module-resolver';
	root: string[];
	alias: Record<string, string>;
}

/**
 * 萬用 key `*` 會讓 alias 命中所有 bare specifier（TS paths 的 `{"*": ["*"]}` 類型設定）
 */
const ALIAS_KEY_WILDCARD_ONLY = '*';

function _escapeRegExp(value: string)
{
	return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * 取出映射表中第一個可用的字串目標（TS paths 為 fallback 陣列，其餘應為單一字串）
 */
function _firstString(value: unknown): string | undefined
{
	if (typeof value === 'string')
	{
		return value.length ? value : undefined;
	}

	if (Array.isArray(value))
	{
		return value.map(_firstString).find(item => item !== undefined);
	}

	return undefined;
}

/**
 * alias 只能重寫專案內的相對路徑；
 * 型別入口常指向 `./node_modules/@types/*`，重寫它們會把型別解析變成執行期模組解析
 */
function _isRewritableTarget(target: string)
{
	return (target.startsWith('./') || target.startsWith('../'))
		&& !target.includes('node_modules');
}

/**
 * 將 TS paths / package.json imports 的萬用字串映射轉成正則 alias：
 * `"@/*": ["./src/*"]` -> `'^@/(.+)': './src/\\1'`
 */
function _toAliasEntry(key: string, target: string): [aliasKey: string, aliasValue: string]
{
	const keyStarIndex = key.indexOf('*');

	if (keyStarIndex === -1)
	{
		return [`^${_escapeRegExp(key)}$`, target];
	}

	const suffix = key.slice(keyStarIndex + 1);
	const aliasKey = `^${_escapeRegExp(key.slice(0, keyStarIndex))}(.+)${suffix ? _escapeRegExp(suffix) : ''}`;

	const targetStarIndex = target.indexOf('*');
	const aliasValue = targetStarIndex === -1
		? target
		: `${target.slice(0, targetStarIndex)}\\1${target.slice(targetStarIndex + 1)}`;

	return [aliasKey, aliasValue];
}

function _collectAlias(entries: Record<string, unknown> | undefined, alias: Record<string, string>)
{
	for (const [key, value] of Object.entries(entries ?? {}))
	{
		if (key === ALIAS_KEY_WILDCARD_ONLY)
		{
			continue;
		}

		const target = _firstString(value);

		if (!target || !_isRewritableTarget(target))
		{
			continue;
		}

		const [aliasKey, aliasValue] = _toAliasEntry(key, target);

		alias[aliasKey] = aliasValue;
	}
}

/**
 * 建立 `babel-plugin-module-resolver` 選項：
 * - `root` 以 `paths.appSrc` 解析無前綴的專案內路徑
 * - `alias` 由 tsconfig `paths`（`@` 等別名）
 *   與 package.json `imports`（Node.js `#` Subpath Imports）推導，
 *   同名時以 package.json 為準，因為 `#` 的正式來源是 package.json
 */
export function createBabelModuleResolverOptions(tsconfigPath?: string): IBabelModuleResolverOptions
{
	const tsconfigJSON = getCurrentTsconfig(paths.appRoot, null, tsconfigPath ?? paths.tsconfigJson);
	const packageJson = readJsonSync(paths.appPackageJson) as PackageJson;

	const alias: Record<string, string> = {};

	_collectAlias(tsconfigJSON?.compilerOptions?.paths, alias);
	_collectAlias(packageJson?.imports, alias);

	return {
		name: 'babel-plugin-module-resolver',
		root: [paths.appSrc],
		alias,
	};
}
