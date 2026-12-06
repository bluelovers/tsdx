import { shellTestFile } from './shell';
import { expect } from 'expect';

export function expectShellTestFile(target: string, exists = true)
{
	// @ts-ignore
	const e = expect(shellTestFile(target));

	return exists ? e.toBeTruthy() : e.toBeFalsy()
}
