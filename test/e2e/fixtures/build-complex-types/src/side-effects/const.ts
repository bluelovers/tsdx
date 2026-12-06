
/**
 * 無匯出的共享狀態，定義於函式與 IIFE 之外，供下方各副作用寫入
 */
export const sideEffectState: Record<string, boolean> = {};

/**
 * 無匯出的頂層共享狀態，供下方各副作用寫入
 */
export const indexSideEffectState: Record<string, boolean> = {};
