import { circularBValue } from './circular-b';

/**
 * 循環引用 A：模組初始化順序錯誤時此值會是 undefined
 */
export const circularAValue = 'a';

export function describeCircular(): string
{
	return `${circularAValue} + ${circularBValue()}`;
}
