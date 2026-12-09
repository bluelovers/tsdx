import { OutputOptions, RollupOptions } from 'rollup';
import { TsdxOptions } from './types';
import { ITSResolvable } from 'ts-type/lib/generic';

export interface ITsdxConfig
{
	rollup<T extends RollupOptions & { output: OutputOptions }>(config: T, _options: TsdxOptions): ITSResolvable<T>;
}
