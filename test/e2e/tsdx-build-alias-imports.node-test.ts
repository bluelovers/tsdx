/// <reference types="node" />
import { before, describe, it } from 'node:test';
import type { TestContext } from 'node:test';
import { createRequire } from 'node:module';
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
const fixtureName = 'build-alias-imports';
const stageName = getStageName(testDir, fixtureName);
const stagePath = getStagePath(stageName);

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

		checkCompileFiles();

		t.assert.strictEqual(output.code, 0);
	});

	maybe('should bundle node subpath imports and typescript path aliases', (t: TestContext) =>
	{
		t.assert.ok(
			!grepCompileFiles(UNRESOLVED_SPECIFIER),
			'expect alias specifiers to be bundled',
		);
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
