import { sideEffectState } from './const';

import isYesterday from 'dayjs/plugin/isYesterday';
import dayjs from 'dayjs';

dayjs.extend(isYesterday);

// dayjs();

/**
 * 無匯出、僅以副作用執行的邏輯：純函式呼叫，寫入區域外狀態
 */
function plainSideEffect(): void
{
	sideEffectState['TSDX_SIDE_EFFECT_PLAIN'] = true;
}

plainSideEffect();

/**
 * 無匯出、僅以副作用執行的邏輯：IIFE 包覆，寫入區域外狀態
 */
(() =>
{
	sideEffectState['TSDX_SIDE_EFFECT_IIFE'] = true;
})();

/**
 * 無匯出、僅以副作用執行的邏輯：IIFE 內呼叫函式，寫入區域外狀態
 */
function calledByIife(): void
{
	sideEffectState['TSDX_SIDE_EFFECT_IIFE_CALL'] = true;
}

(() =>
{
	calledByIife();
})();
