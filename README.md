# @bluelovers/tsdx

`@bluelovers/tsdx` 是 [jaredpalmer/tsdx](https://github.com/jaredpalmer/tsdx) 的 fork：
以 Rollup 為核心的 TypeScript 套件建置 CLI，將 `src/` 以零設定 (Zero-config) 方式打包為可發布的產物——
預設輸出 CommonJS 與 ES Module，CommonJS 再依 `process.env.NODE_ENV` 區分 development / production 兩份實作，
型別宣告檔 (`.d.ts`) 產出為共用。

fork 之後的維護走向與上游不同，聚焦於：

- **`build`** — 唯一推薦的建置指令
- **`dts`** — 單獨產出 `.d.ts`，底層為 `@bluelovers/dts-bundle-generator`
- **`TSDX_FORMAT` 特殊模式** — 打包輸出為非 ESM 時追加內容
- **`create` / `test`** — 已停止維護，改用替代方案（見文末）

## 指令

### `build`

`@bluelovers/tsdx build` 是主要指令，也是唯一推薦使用的指令。

打包基於 `src/` 底下的入口檔，**預設入口為 `index`（即 `src/index.ts`）**——原始檔請放在 `src/` 目錄；可用 `--entry` / `-i` 指定其他入口，建置前會檢查入口檔是否存在。

建置流程：預設清空 `dist/`（`--noClean` 可關閉）→ 格式含 CJS 時寫入入口檔 → 以 Rollup 依序打包各格式。產物結構：

```text
dist/
├── index.cjs                     # CJS 入口
├── index.cjs.development.cjs     # development 實作
├── index.cjs.development.cjs.map
├── index.cjs.production.min.cjs  # production 實作（已壓縮）
├── index.cjs.production.min.cjs.map
├── index.d.ts                    # 型別宣告
├── index.esm.mjs                 # ES Module
└── index.esm.mjs.map
src/
├── index.ts                      # 入口檔
├── index.cts                     # CommonJS 入口檔 (非必要，僅在使用特殊打包模式時使用)
```

CJS 入口在執行期依 `NODE_ENV` 決定載入 development 或 production 版本：

```js
'use strict'

if (typeof process !== 'undefined' && process.env.NODE_ENV !== 'production') {
  module.exports = require('./index.cjs.development.cjs')
} else {
  module.exports = require('./index.cjs.production.min.cjs')
}
```

可用選項：

| 選項 | 說明 |
| --- | --- |
| `--entry, -i` | 入口模組（預設 `src/index.ts`） |
| `--target` | 目標環境（預設 `node`） |
| `--targetVersion` | 目標環境版本（如 `16`、`current`） |
| `--name` | UMD build 暴露的名稱 |
| `--outputName` | 輸出檔名（預設 `index`） |
| `--format` | 輸出格式（如 `cjs,esm`） |
| `--noClean` | 不清理 `dist` 資料夾 |
| `--tsconfig` | 自訂 tsconfig 路徑 |
| `--transpileOnly` | 跳過型別檢查 |
| `--esmMinify` | 壓縮 ESM 產物 (預設開啟) |
| `--extractErrors` | 提取 `invariant` 錯誤碼至 `./errors/codes.json` |

### `dts`

`@bluelovers/tsdx dts` 適用於內建 `build` 沒有成功打包建立 `.d.ts` 時、或只想要 `.d.ts` 的情況；底層實際上是 `@bluelovers/dts-bundle-generator`。

### 建議的 `scripts` 設定

```json
{
  "build": "node --run build:tsdx && node --run build:dts:bundle",
  "build:dts:bundle": "ynpx @bluelovers/dts-bundle-generator -o ./dist/index.d.ts ./src/index.ts --no-banner --inline-declare-global & echo build:dts:bundle",
  "build:dts:copy": "copy .\\src\\index.d.ts .\\dist\\index.d.ts & echo build:dts",
  "build:dts:tsc": "node --run build:dts:tsc:emit & node --run build:dts:copy",
  "build:dts:tsc:emit": "tsc --emitDeclarationOnly --declaration --noEmit false",
  "build:tsdx": "ynpx @bluelovers/tsdx build --target node --name index"
}
```

其中 `--target node --name index` 是為了與原版 tsdx 指令相容才顯式附加；本專案會自動附加預設值（`--target` 預設 `node`、輸出檔名預設 `index`），可省略。

當 `node --run build:tsdx` 與 `node --run build:dts:bundle` 不能正確生成 `.d.ts` 時，可將 `build:dts:bundle` 換為 `build:dts:tsc`（改以 `tsc --emitDeclarationOnly` 產出後複製進 `dist/`）。

## `package.json` 欄位

對應建置產物的 `package.json` 設定：

```json
{
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "require": "./dist/index.cjs",
      "import": "./dist/index.esm.mjs"
    },
    "./package.json": "./package.json",
    "./src/*": "./src/*"
  },
  "main": "dist/index.cjs",
  "unpkg": "dist/index.umd.production.min.cjs",
  "module": "dist/index.esm.mjs",
  "types": "dist/index.d.ts",
  "typings": "dist/index.d.ts"
}
```

## 特殊模式：非 ESM 輸出追加內容 (非必要)

打包時可以 `process.env.TSDX_FORMAT` 判斷目前的輸出格式。在入口檔案放入以下區塊：

```ts
if (process.env.TSDX_FORMAT !== 'esm')
{
	Object.defineProperty(_, "__esModule", { value: true });
	Object.defineProperty(_, "default", { value: _ });
}
```

當打包輸出為非 ESM 檔案（如 CJS）時，此區塊會被保留，將 `__esModule` 與 `default` 追加至輸出；輸出為 ESM 時則不包含這段內容。

配套的入口模板如下，複製進專案後依專案結構改寫：

**`index.ts`** — 入口檔模板（`build` 預設入口為 `src/index.ts`）：

```ts
/**
 * @deprecated change this file to match your project structure
 */
const _ = {};

if (process.env.TSDX_FORMAT !== 'esm')
{
	Object.defineProperty(_, "__esModule", { value: true });
	Object.defineProperty(_, "default", { value: _ });
}

export default _;
```

**`index.cts`** — 與 `index.ts` 同目錄（其 `import ... from './index'` 即指向 `index.ts`），以 `export =` 形式轉出其預設匯出（CommonJS 用）：

```cts
// @ts-ignore
import _ from './index';

// @ts-ignore
export = _
```

## `tsconfig.json` 模板

推薦的 `tsconfig.json` 模板如下：

```json
{
  "extends": "@bluelovers/tsconfig/tsdx/index.json",
  "compilerOptions": {
    "importHelpers": true,
    "moduleResolution": "bundler",
    "ignoreDeprecations": "6.0",
    "rootDir": "src",
    "paths": {
      "@/*": ["./src/*"],
      "#/*": ["./*"]
    },
    "types": [
      "jest",
      "node"
    ]
  },
  "exclude": [
    "dist",
    "node_modules",
    "__fixtures__",
    "__snapshots__",
    "coverage",
    "test"
  ]
}
```

`types` 欄位用來主動指定要載入的 global types——新版 TypeScript 預設不載入，需在此明列（`jest`、`node` 分別對應 `@types/jest`、`@types/node`；未安裝對應套件時會出現下方 FAQ 的錯誤）。

## TypeScript 版本要求

請使用 TypeScript < 7 才能使用本專案的打包模式，推薦為 `typescript@6`。

## 已停止維護的指令

### `create`

原本的 `create <pkg>` 以互動方式選擇模板、複製專案骨架、產生 `package.json`，並可選自動安裝依賴；現已停止維護，新專案請改用：

```bash
yarn-tool init <pkg> --tsdx
```

會建立配套於本專案的檔案與設定結構，並且包含預設的 `tsconfig.json`。

### `test`

`test` 指令目前是依賴 Jest，已停止維護；建議改用 Node.js 原生測試 (node:test)、Vitest，或任何你喜歡的測試框架。

## 錯誤處理 FAQ

### 找不到 `@types/node` 或 `undici-types`

部分環境下（常見發生於 pnpm）會出現「找不到 `@types/node`」，或找到了 `@types/node` 卻無法找到其內包含的 `undici-types`。本專案推薦的 `tsconfig.json` 模板 `compilerOptions.types` 含 `node`，未安裝對應型別套件時即會觸發。

原因：pnpm 預設採用嚴格的 `node_modules` 結構，未顯式安裝的相依套件不會暴露給專案，型別套件的相依（如 `undici-types`）因此無法解析。

透過顯式安裝即可解決——將缺少的套件加入專案的 `devDependencies`：

```bash
pnpm add -D @types/node
pnpm add -D undici-types
```
