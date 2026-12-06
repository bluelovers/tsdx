import type { Entity, EventName, Nullable } from './types';
import { Direction } from './enums';

/**
 * 跨檔介面合併 (Declaration Merging) 與多重載函式
 */
export interface User extends Entity
{
	name: string;
	tags: readonly string[];
}

export interface User
{
	email?: Nullable<string>;
}

/**
 * 載入結果的多載：依是否傳入 fallback 決定回傳型別
 */
export function findUser(id: string): User | undefined;
export function findUser(id: string, fallback: User): User;
export function findUser(id: string, fallback?: User): User | undefined
{
	return fallback && id === fallback.id ? fallback : undefined;
}

export function userEventName(user: User): EventName<typeof user.name extends string ? 'user' : never>
{
	return `${user.name}Changed` as EventName<'user'>;
}

export const DEFAULT_DIRECTION = Direction.Up;
