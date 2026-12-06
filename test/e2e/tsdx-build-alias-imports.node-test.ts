/// <reference types="node" />
import { before, describe, it } from 'node:test';
import type { TestContext } from 'node:test';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { getStageName, getStagePath, setupStageWithFixture, teardownStage } from '../utils/fixture';
import { execBin, shellSilentInCi, shellTestFile } from '../utils/shell';
import { join } from 'upath2';
import { maybe } from 'node-test-maybe';

shellSilentInCi();

const testDir = 'e2e';
const fixtureName = 'build-alias-imports';
const stageName = getStageName(testDir, fixtureName);
const stagePath = getStagePath(stageName);

const EXPECTED_COMPILE_FILES = [
	'dist/index.cjs',
	'dist/index.cjs.development.cjs',
	'dist/index.cjs.production.min.cjs',
	'dist/index.esm.mjs',
	'dist/index.d.ts',
] as const;

/**
 * 實際承載 bundle 內容的產物（`dist/index.cjs` 僅為切換 dev/prod 的轉接檔）
 * The outputs that actually carry the bundle (`dist/index.cjs` only switches dev/prod builds)
 */
const BUNDLE_OUTPUT_FILES = [
	'dist/index.cjs.development.cjs',
	'dist/index.cjs.production.min.cjs',
	'dist/index.esm.mjs',
] as const;

/**
 * 未被 bundle 的別名字串（`#/lib`、`@/alias`）會以 import specifier 形式殘留在產物中
 * Unbundled alias specifiers (`#/lib`, `@/alias`) remain in the output as import specifiers
 */
const UNRESOLVED_SPECIFIER = /['"](?:#|@)\/[^'"]+['"]/;

describe('build alias imports', () =>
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

		EXPECTED_COMPILE_FILES.forEach(file =>
		{
			t.assert.ok(shellTestFile(join(stagePath, file)), `expect ${file}`);
		});

		t.assert.strictEqual(output.code, 0);
	});

	maybe('should bundle node subpath imports and typescript path aliases', (t: TestContext) =>
	{
		BUNDLE_OUTPUT_FILES.forEach(file =>
		{
			const code = readFileSync(join(stagePath, file), 'utf8');

			t.assert.ok(
				!UNRESOLVED_SPECIFIER.test(code),
				`expect alias specifiers to be bundled into ${file}`,
			);
		});
	});

	maybe('should expose runtime values resolved from both alias mechanisms', (t: TestContext) =>
	{
		const stageRequire = createRequire(join(stagePath, 'noop.cjs'));
		const output = stageRequire(join(stagePath, 'dist/index.cjs'));

		t.assert.strictEqual(output.LIB_SOURCE, 'subpath-imports');
		t.assert.strictEqual(output.ALIAS_SOURCE, 'path-alias');
		t.assert.strictEqual(
			output.describeSources(),
			'hello from subpath-imports / hello from path-alias',
		);
	});
});
