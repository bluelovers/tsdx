import './side-effects/side-effects';
import { Direction, directionLabel, levelScore, Level } from './enums';

import { indexSideEffectState, sideEffectState } from './side-effects/const';

import dayjs from 'dayjs';
import isToday from 'dayjs/plugin/isToday';
import isTomorrow from 'dayjs/plugin/isTomorrow';

dayjs.extend(isToday);


console.log(sideEffectState);

export const dayjsIsToday = typeof (dayjs().isToday);

(() => {
	dayjs.extend(isTomorrow);
	console.log(dayjs().isTomorrow());
})();

/**
 * 直接在 index 模組頂層執行、無匯出的副作用：純函式呼叫，寫入頂層狀態
 */
function indexPlainSideEffect(): void
{
	indexSideEffectState['TSDX_INDEX_PLAIN'] = true;
}

indexPlainSideEffect();

/**
 * 直接在 index 模組頂層執行、無匯出的副作用：IIFE 包覆，寫入頂層狀態
 */
(() =>
{
	indexSideEffectState['TSDX_INDEX_IIFE'] = true;
})();

/**
 * 直接在 index 模組頂層執行、無匯出的副作用：IIFE 內呼叫函式，寫入頂層狀態
 */
function indexCalledByIife(): void
{
	indexSideEffectState['TSDX_INDEX_IIFE_CALL'] = true;
}

(() =>
{
	indexCalledByIife();
})();
import { applyFormat, format } from './format';
import { describeCircular } from './circular-a';
import { DEFAULT_DIRECTION, findUser, userEventName, type User } from './models';
import type { DeepReadonly, EventName, UnwrapPromise } from './types';

export { Direction, Level, directionLabel, levelScore, applyFormat, format, describeCircular, findUser };
export type { DeepReadonly, EventName, UnwrapPromise, User };
export * from './type-reexport';

/**
 * 泛型容器：觀測泛型、private 欄位與存取器的輸出形態
 */
export class Store<T extends { id: string }>
{
	#items = new Map<string, T>();

	static readonly DEFAULT_EVENT = 'storeChanged' as EventName<'store'>;

	add(item: T): this
	{
		console.log('indexSideEffectState', indexSideEffectState);
		this.#items.set(item.id, item);
		return this;
	}

	get size(): number
	{
		return this.#items.size;
	}

	get(id: string): T | undefined
	{
		return this.#items.get(id);
	}
}

const seedUser: User = {
	id: 'user-1',
	createdAt: 0,
	name: 'alice',
	tags: ['admin'],
};

export const STORE = new Store<User>().add(seedUser);

export const LABELS = {
	[Direction.Up]: 'up',
	[Direction.Down]: 'down',
} as const satisfies Record<Direction, string>;

export function describeAll(): string
{
	return [
		directionLabel(DEFAULT_DIRECTION),
		directionLabel(Direction.Down),
		String(levelScore(Level.TSDX_CONST_ENUM_HIGH)),
		applyFormat('x', { upper: true }),
		describeCircular(),
		userEventName(seedUser),
		findUser('user-1', seedUser).name,
		STORE.get('user-1')?.name ?? 'missing',
		STORE.size.toFixed(0),
	].join(' | ');
}

export type Resolved = UnwrapPromise<Promise<DeepReadonly<User>>>;

export default describeAll;
