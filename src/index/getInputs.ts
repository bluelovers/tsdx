import { getInputsWithFormat } from './getInputs-app';
import { NormalizedOpts } from '../types';
import { IModuleFormat } from '@ts-type/tsdx-extensions-by-format';
import { reduce } from 'bluebird';

export async function getInputs(
	entries: string | string[],
	source: string,
	formatList: IModuleFormat[],
)
{
	return reduce(formatList, async (a, format) => {
		a[format] = await getInputsWithFormat(entries, source, format)
		return a
	}, {} as NormalizedOpts["input"])
}
