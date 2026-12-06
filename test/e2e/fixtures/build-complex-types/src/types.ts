/**
 * 複雜型別集中定義：條件、映射、模板字面型別與 infer 推斷
 */

export type Primitive = string | number | boolean | null | undefined;

export type DeepReadonly<T> = T extends Primitive
	? T
	: T extends ReadonlyArray<infer U>
		? ReadonlyArray<DeepReadonly<U>>
		: { readonly [K in keyof T]: DeepReadonly<T[K]> };

export type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

export type EventName<T extends string> = `${T}Changed`;

export type Nullable<T> = T | null | undefined;

export interface Entity<TId extends string = string>
{
	id: TId;
	createdAt: number;
}

export type EntityPayload<T extends Entity> = DeepReadonly<Omit<T, 'createdAt'>>;
