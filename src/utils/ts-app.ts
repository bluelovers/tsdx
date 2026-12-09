import { NormalizedOpts, TsdxOptions } from '../types';
import { findTsconfig } from '@yarn-tool/find-tsconfig';
import { paths } from '../app-constants';
import { resolve } from 'upath2';

export function handleTsconfigPath<T extends Pick<NormalizedOpts | TsdxOptions, 'tsconfig'>>(opts: T)
{
	let tsconfig = opts.tsconfig;

	if (tsconfig)
	{
		tsconfig = resolve(paths.appRoot, tsconfig)
	}
	else
	{
		tsconfig = void 0
	}

	const tsconfigPath = tsconfig || findTsconfig(paths.appRoot) || paths.tsconfigJson;

	return {
		tsconfig,
		tsconfigPath,
	}
}
