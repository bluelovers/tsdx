import { getExtensionsByFormat, IModuleFormat } from '@ts-type/tsdx-extensions-by-format';
import { resolveApp } from '../app-constants';
import { isFile } from './isFile';

export async function jsOrTs(filename: string, currentFormat: IModuleFormat)
{
	let ret: string;
	for (const ext of getExtensionsByFormat(currentFormat))
	{
		const name = `${filename}${ext}`;
		ret = resolveApp(name);
		if (await isFile(ret))
		{
			break;
		}
	}

	return ret;
}
