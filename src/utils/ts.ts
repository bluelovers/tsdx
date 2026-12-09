import { pathExistsSync } from 'fs-extra';

export function assertTsconfigPathExists(tsconfig: string, tsconfigPath: string)
{
	if (tsconfig && !pathExistsSync(tsconfigPath))
	{
		throw new Error('Target tsconfig does not exist: ' + tsconfigPath);
	}
}
