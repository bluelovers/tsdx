/**
 * namespace 與型別合併——打包器常見的降級盲區
 */
export namespace format
{
	export const prefix = '[fmt]';

	export function label(value: string): string
	{
		return `${prefix}:${value}`;
	}

	export interface Options
	{
		upper?: boolean;
	}
}

export function applyFormat(value: string, options?: format.Options): string
{
	const result = format.label(value);
	return options?.upper ? result.toUpperCase() : result;
}
