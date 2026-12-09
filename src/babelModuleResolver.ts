/**
 * `babel-plugin-module-resolver` 的選項
 */
export interface IBabelModuleResolverOptions
{
	name: 'babel-plugin-module-resolver';
	root: string[];
	alias: Record<string, string>;
}
