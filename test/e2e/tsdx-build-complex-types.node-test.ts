/// <reference types="node" />
import { before, describe, it, test } from 'node:test';
import type { TestContext } from 'node:test';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import {
	checkCompileFiles,
	getStageName,
	getStagePath,
	grepCompileFiles,
	setupStageWithFixture,
	teardownStage,
} from '../utils/fixture';
import { execBin, shellSilentInCi } from '../utils/shell';
import { join } from 'upath2';
import { maybe } from 'node-test-maybe';

shellSilentInCi();

const testDir = 'e2e';
const fixtureName = 'build-complex-types';
const stageName = getStageName(testDir, fixtureName);
const stagePath = getStagePath(stageName);

/**
 * 只含型別的 import/export 若未被擦除，會殘留為執行期 import specifier
 */
const TYPE_ONLY_RESIDUE = /(?:import|export)\s*\{[^}]*\}\s*from\s*['"]\.\/type-reexport['"]/;

/**
 * const enum 產物的兩個觀測面：enum 物件本體是否保留、
 * 呼叫端成員存取是否已內聯為字面值；
 * 標記取自唯一名稱 TSDX_CONST_ENUM_HIGH，不受壓縮改名影響
 */
const CONST_ENUM_OBJECT = /TSDX_CONST_ENUM_HIGH/;
const CONST_ENUM_INLINED_CALL = /levelScore\(2\s*[)/]/;

describe('build complex types', () =>
{
	before(() =>
	{
		teardownStage(stageName);
		setupStageWithFixture(testDir, stageName, fixtureName);
	});

	it('should compile files into a dist directory', (t: TestContext) =>
	{
		const output = execBin('build --format cjs,esm', {
			silent: false,
		});

		checkCompileFiles();

		t.assert.strictEqual(output.code, 0);
	});

	test('should erase type-only re-exports from the runtime bundles', (t: TestContext) =>
	{
		t.assert.ok(
			!grepCompileFiles(TYPE_ONLY_RESIDUE),
			'expect type-only re-exports to be erased',
		);
	});

	test('should output const enum object while inlining call-site members', (t: TestContext) =>
	{
		t.assert.ok(
			grepCompileFiles(CONST_ENUM_OBJECT),
			'expect const enum object TSDX_CONST_ENUM_HIGH to survive in bundles',
		);
		t.assert.ok(
			grepCompileFiles(CONST_ENUM_INLINED_CALL),
			'expect call sites inlined to levelScore(2)',
		);
	});

	/**
	 * 已執行的無匯出邏輯不應被 tree-shaking 移除；四項各自獨立判定，
	 * 以區分純函式呼叫與 IIFE、外部模組與入口頂層各自的存活狀態
	 */
	maybe('should keep side-effects.ts plain call in the bundles', (t: TestContext) =>
	{
		t.assert.ok(
			grepCompileFiles(/TSDX_SIDE_EFFECT_PLAIN/),
			'expect side-effects.ts plain call to survive (removal is a bug)',
		);
	});

	maybe('should keep side-effects.ts IIFE in the bundles', (t: TestContext) =>
	{
		t.assert.ok(
			grepCompileFiles(/TSDX_SIDE_EFFECT_IIFE\b/),
			'expect side-effects.ts IIFE to survive (removal is a bug)',
		);
	});

	maybe('should keep side-effects.ts IIFE calling a function in the bundles', (t: TestContext) =>
	{
		t.assert.ok(
			grepCompileFiles(/TSDX_SIDE_EFFECT_IIFE_CALL/),
			'expect side-effects.ts IIFE-wrapped function call to survive (removal is a bug)',
		);
	});

	maybe('should keep index.ts top-level plain call in the bundles', (t: TestContext) =>
	{
		t.assert.ok(
			grepCompileFiles(/TSDX_INDEX_PLAIN/),
			'expect index.ts top-level plain call to survive (removal is a bug)',
		);
	});

	maybe('should keep index.ts top-level IIFE in the bundles', (t: TestContext) =>
	{
		t.assert.ok(
			grepCompileFiles(/TSDX_INDEX_IIFE\b/),
			'expect index.ts top-level IIFE to survive (removal is a bug)',
		);
	});

	maybe('should keep index.ts top-level IIFE calling a function in the bundles', (t: TestContext) =>
	{
		t.assert.ok(
			grepCompileFiles(/TSDX_INDEX_IIFE_CALL/),
			'expect index.ts top-level IIFE-wrapped function call to survive (removal is a bug)',
		);
	});

	/**
	 * 入口宣告檔須保留：型別 re-export、const enum 與 namespace 宣告、
	 * 介面合併的兩段、多載的兩條簽章、`#private;` 欄位遮蔽
	 */
	const DECLARATION_EXPECTATIONS: [RegExp, string][] = [
		[/export type DeepReadonly<T>/, 'complex conditional type re-exported'],
		[/export type Resolved = UnwrapPromise/, 'chained type alias present'],
		[/export declare const enum Level/, 'const enum declaration kept'],
		[/export declare namespace format/, 'namespace declaration kept'],
		[/export interface User extends Entity/, 'first merged interface block'],
		[/export interface User \{\s*\n\temail\?/, 'second merged interface block'],
		[/export declare function findUser\(id: string\): User \| undefined;/, 'overload signature 1'],
		[/export declare function findUser\(id: string, fallback: User\): User;/, 'overload signature 2'],
		[/#private;/, 'private field masked'],
	];

	maybe('should surface complex types and merged declarations in index.d.ts', (t: TestContext) =>
	{
		const declaration = readFileSync(join(stagePath, 'dist/index.d.ts'), 'utf8');

		DECLARATION_EXPECTATIONS.forEach(([pattern, message]) =>
		{
			t.assert.ok(pattern.test(declaration), `expect d.ts to contain: ${message}`);
		});
	});

	/**
	 * 統計編譯產物中 extend（不含 extends）的出現次數，以快照鎖定現行數值
	 */
	const EXTEND_COUNT_TARGETS = [
		'dist/index.esm.mjs',
		'dist/index.cjs.development.cjs',
		'dist/index.cjs.production.min.cjs',
		'dist/index.d.ts',
	];

	test('should count extend occurrences in compile outputs', (t: TestContext) =>
	{
		const counts = Object.fromEntries(EXTEND_COUNT_TARGETS.map(file =>
		{
			const source = readFileSync(join(stagePath, file), 'utf8');

			return [file, (source.match(/\bextend\b/g) ?? []).length];
		}));

		t.assert.snapshot(counts);
	});

	/**
	 * 載入編譯檔後，fixture 已在共用的 dayjs 實例上註冊 plugin，
	 * 直接呼叫驗證註冊後的方法可用
	 */
	test('should call dayjs plugin methods after loading the compiled bundle', (t: TestContext) =>
	{
		const stageRequire = createRequire(join(stagePath, 'noop.cjs'));

		stageRequire(join(stagePath, 'dist/index.cjs'));

		const dayjs = stageRequire('dayjs');

		t.assert.strictEqual(typeof dayjs().isYesterday(), 'boolean');
		t.assert.strictEqual(typeof dayjs().isToday(), 'boolean');
		t.assert.strictEqual(typeof dayjs().isTomorrow(), 'boolean');
	});

	test('should evaluate circular imports, namespaces and generics at runtime', (t: TestContext) =>
	{
		const stageRequire = createRequire(join(stagePath, 'noop.cjs'));
		const output = stageRequire(join(stagePath, 'dist/index.cjs'));

		t.assert.strictEqual(
			output.describeAll(),
			'direction:up | direction:down | 20 | [FMT]:X | a + b(a) | aliceChanged | alice | alice | 1',
		);
		t.assert.strictEqual(output.Store.DEFAULT_EVENT, 'storeChanged');
		t.assert.strictEqual(output.LABELS[output.Direction.Down], 'down');
	});
});
