import { type Plugin } from "rollup"
import { tsdxDtsBundleGenerator } from './rollupDtsBundleGenerator-app';
import { logError } from '../logError';

export interface ICliDtsBundleGeneratorConfig
{
	['no-check']?: boolean,
	['no-throw-when-check']?: boolean;

	['external-types']?: string[],
	['external-imports']?: string[],
	['external-inlines']?: string[],

	['inline-declare-externals']?: boolean,
	['inline-declare-global']?: boolean,
	['umd-module-name']?: string,
	['sort']?: boolean,
	['no-banner']?: boolean,
	['respect-preserve-const-enum']?: boolean,
	['export-referenced-types']?: boolean,

	['fail-on-class']?: boolean,

	['project']?: string,
	['disable-symlinks-following']?: boolean,
	['symlinks-following']?: boolean,

	outputFile?: string,
	declarationDir?: string,
}

export interface IPluginDtsBundleGeneratorConfig extends ICliDtsBundleGeneratorConfig
{
	entries?: string | string[],
}

export async function tsdxDtsBundleGeneratorAsync(entries: string | string[], opts: ICliDtsBundleGeneratorConfig = {})
{
	return tsdxDtsBundleGenerator(entries, opts)
}

/**
 * @see https://gitlab.com/rondonjon/rollup-plugin-dts-bundle-generator/-/blob/master/src/index.ts?ref_type=heads
 */
export function rollupDtsBundleGenerator(pluginConfig: IPluginDtsBundleGeneratorConfig = {})
{
	return {
		name: "dts-bundle-generator",
		// @ts-ignore
		renderStart(outputConfig, inputConfig)
		{
			try
			{
				pluginConfig['no-throw-when-check'] ??= true;
				tsdxDtsBundleGenerator(pluginConfig.entries, pluginConfig);
			}
			catch (e)
			{
				logError(e);
			}

		},
	} satisfies Plugin
}
