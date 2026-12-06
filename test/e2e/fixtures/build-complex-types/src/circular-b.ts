import { circularAValue } from './circular-a';

export function circularBValue(): string
{
	return `b(${circularAValue})`;
}
