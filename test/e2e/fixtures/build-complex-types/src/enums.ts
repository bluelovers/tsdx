/**
 * 執行期 enum 與 const enum 併存，觀測兩者在產物中的命運
 */

export enum Direction
{
	Up = 'up',
	Down = 'down',
}

export const enum Level
{
	TSDX_CONST_ENUM_LOW = 1,
	TSDX_CONST_ENUM_HIGH = 2,
}

export function directionLabel(direction: Direction): string
{
	return `direction:${direction}`;
}

export function levelScore(level: Level): number
{
	return level * 10;
}
