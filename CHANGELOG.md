# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [5.0.3](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@5.0.2...@bluelovers/tsdx@5.0.3) (2026-12-09)



### 📦　Code Refactoring

* **config:** 更新路徑常數定義並修正引用路徑 ([ea333b5](https://github.com/bluelovers/tsdx/commit/ea333b5fe8c1bbe83a76b6afacd061557ed2694c))
* **core:** 重構核心邏輯並將模組拆分為 `-app` 結尾檔案 ([1e0a309](https://github.com/bluelovers/tsdx/commit/1e0a30912c8478281d8b8676d58656ec77989ad9))



## [5.0.2](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@5.0.1...@bluelovers/tsdx@5.0.2) (2026-12-09)


### BREAKING CHANGES

* **deps:** 調降開發依賴版本並新增 tsx 執行工具



### ✨　Features

* **docs:** 新增專案說明文件 README.md ([87b0f8c](https://github.com/bluelovers/tsdx/commit/87b0f8c5c5a3f060ed1c971b0d402862059277dc))


### 📚　Documentation

* **readme:** 更新 TypeScript 型別配置說明與常見錯誤 FAQ ([7a71925](https://github.com/bluelovers/tsdx/commit/7a7192561d47ec7bc5c9ea118c7b0e661c42f4d4))


### 🛠　Build System

* **ci:** 在測試工作流中新增非 Node.js 20 版本之測試步驟 ([30f5dde](https://github.com/bluelovers/tsdx/commit/30f5dde4a50251cddbdb4efc8a2147ef1162477e))
* **deps:** 調降開發依賴版本並新增 tsx 執行工具 ([0df2a27](https://github.com/bluelovers/tsdx/commit/0df2a276e13824d218f2e093b80668bcd006b3f3))


### ⚙️　Continuous Integration

* 修改測試工作流以包含構建步驟 ([9118b4a](https://github.com/bluelovers/tsdx/commit/9118b4aaf4de7bde68814ca5fdcd0fffbd27c53c))


### ♻️　Chores

* **docs:** 重新命名舊版 README 檔案 ([4078910](https://github.com/bluelovers/tsdx/commit/40789100c6161a8256136eb26fef88d8b9c27234))


### 🔖　Miscellaneous

* . ([371f78d](https://github.com/bluelovers/tsdx/commit/371f78d6ea2af857de6a6d92e9b6637b5f037029))
* . ([926033e](https://github.com/bluelovers/tsdx/commit/926033e5c4bd87a5017581b482cebf0b136bd69d))
* . ([6d029c5](https://github.com/bluelovers/tsdx/commit/6d029c58a67dff045087248cb5b55beef91a809f))



## [5.0.1](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@4.2.1...@bluelovers/tsdx@5.0.1) (2026-12-06)


### BREAKING CHANGES

* 版本從 4.2.1 升級至 5.0.0，包含大量依賴項的大版本更新，可能導致開發環境或建置流程需要調整。



### 📦　Code Refactoring

* **e2e:** 在測試 Fixture 中加入狀態偵錯日誌 ([bc6ba2d](https://github.com/bluelovers/tsdx/commit/bc6ba2d6e46e5fd967fdf3a1ae83955a2af7563f))


### 🚨　Tests

* **e2e:** 驗證模組載入後的副作用與插件註冊行為 ([da73eaa](https://github.com/bluelovers/tsdx/commit/da73eaad854f8a8e5a932d25a9460d1702268f98))
* **e2e:** 新增複雜型別與副作用情境的端對端測試 ([2c2d6ee](https://github.com/bluelovers/tsdx/commit/2c2d6ee1a6733deee7509822056920196f13c102))


### 🛠　Build System

* 發佈 v5.0.0 並升級開發依賴與引入 pnpm workspace ([c63b2fd](https://github.com/bluelovers/tsdx/commit/c63b2fdcb352fca2fc0127ed8b2b8039e7dbf764))


### 🔖　Miscellaneous

* . ([8ecc932](https://github.com/bluelovers/tsdx/commit/8ecc932b3c53e308640b078c1d8de31fc129d18a))



## [4.2.1](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@4.1.6...@bluelovers/tsdx@4.2.1) (2026-12-06)


### BREAKING CHANGES

* **babel:** 整合模組解析器以支援 TypeScript 別名與 Node.js Subpath Imports



### ✨　Features

* **babel:** 整合模組解析器以支援 TypeScript 別名與 Node.js Subpath Imports ([aac4c29](https://github.com/bluelovers/tsdx/commit/aac4c29b9e36d59029ad801913ad14ed60ad7a15))
* **test:** 新增 Node.js 原生測試支援與別名解析整合測試 ([e57f198](https://github.com/bluelovers/tsdx/commit/e57f198b6bc7be7f1e2abe51ba18d7284b256efd))


### 📦　Code Refactoring

* **test:** 調整測試路徑解析邏輯與清理機制 ([54e1db8](https://github.com/bluelovers/tsdx/commit/54e1db8a1087eaf7dea197dc6f1c2d0c055d13ff))


### 🚨　Tests

* **e2e:** 優化端對端測試流程與路徑解析工具 ([e1f80f3](https://github.com/bluelovers/tsdx/commit/e1f80f349ba132295703d2a2c292c35a9e7ecd7e))


### 🔖　Miscellaneous

* . ([40b7f33](https://github.com/bluelovers/tsdx/commit/40b7f3320e82f1977ac35d4a2fae7d722e01c823))



## [4.1.6](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@4.1.5...@bluelovers/tsdx@4.1.6) (2026-12-06)


### BREAKING CHANGES

* **cli:** 強化 test 指令對測試路徑與 testMatch 的支援



### ✨　Features

* **cli:** 強化 test 指令對測試路徑與 testMatch 的支援 ([87b39a1](https://github.com/bluelovers/tsdx/commit/87b39a1a970185d0a47999f0dab283d86176115c))


### 📦　Code Refactoring

* **config:** 更新 TypeScript 模組解析策略並擴充測試路徑常數 ([eaf5190](https://github.com/bluelovers/tsdx/commit/eaf51903e6c83b4d679a136a22f9b73e6381ae86))
* **deps:** 更新依賴版本並調整開發環境配置 ([33b0d51](https://github.com/bluelovers/tsdx/commit/33b0d51df1d628b3baf08360f2ed9b8615557de7))
* **fixtures:** 優化整合測試環境的 TypeScript 配置 ([766cbaf](https://github.com/bluelovers/tsdx/commit/766cbafd4e25c40626b8cf93f067eb9900bae401))


### 🚨　Tests

* **e2e:** 更新端對端測試的 tsconfig 測試案例 ([800f141](https://github.com/bluelovers/tsdx/commit/800f141e226ffbafa0815df6987f168ac1812879))
* **fixtures:** 更新 tsconfig 整合測試配置 ([f3507ca](https://github.com/bluelovers/tsdx/commit/f3507cada3154feb62e7996d432d4e5b128e95c3))
* **path:** 優化測試路徑解析機制並新增多格式支援檔案 ([7f338d6](https://github.com/bluelovers/tsdx/commit/7f338d66d848623fb25a36be1df73beb66f6f776))


### 🛠　Build System

* **config:** 將 package scripts 從 yarn 改為 pnpm ([bb32e26](https://github.com/bluelovers/tsdx/commit/bb32e266aaaca7b3f5a3ccc05bf0f6ad35f3a78a))


### ♻️　Chores

* **deps:** 更新開發依賴並調整 gitignore 配置 ([389812f](https://github.com/bluelovers/tsdx/commit/389812f5fef7b5d87142b2805095719759036864))



## [4.1.5](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@4.1.2...@bluelovers/tsdx@4.1.5) (2025-10-08)

**Note:** Version bump only for package @bluelovers/tsdx





## [4.1.2](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@4.0.2...@bluelovers/tsdx@4.1.2) (2024-07-29)


### BREAKING CHANGES

* try use global typescript



### ✨　Features

* only load typescript once ([ca8d014](https://github.com/bluelovers/tsdx/commit/ca8d014eec8ccf6115ba9707df6b7e1619dd6271))
* try use global typescript ([815d4c1](https://github.com/bluelovers/tsdx/commit/815d4c1ccdf72e1dcaf6c092cc4a3618a9402b4e))



## [4.0.2](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@4.0.1...@bluelovers/tsdx@4.0.2) (2024-07-28)



### 🚨　Tests

* enable test and avoid error ([8adfa7f](https://github.com/bluelovers/tsdx/commit/8adfa7fa9ae4ffcba40c675de00d78e9cf8db8bf))


### 📌　Dependencies

* update deps ([a23dbae](https://github.com/bluelovers/tsdx/commit/a23dbae1152c990e03f5917929355737e9ee9d53))



## [4.0.1](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@3.4.1...@bluelovers/tsdx@4.0.1) (2024-07-28)


### BREAKING CHANGES

* update deps and disable test



### ⚙️　Continuous Integration

* . ([cd680f5](https://github.com/bluelovers/tsdx/commit/cd680f5fa3aa4036a80ca17e7b7799fd815eb241))


### 📌　Dependencies

* update deps and disable test ([d7d4f91](https://github.com/bluelovers/tsdx/commit/d7d4f91fd7603cbc1592994474976795d6e8c69f))



## [3.4.1](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@3.3.4...@bluelovers/tsdx@3.4.1) (2024-05-30)



### 📌　Dependencies

* update deps ([9649003](https://github.com/bluelovers/tsdx/commit/96490037364c36b476cb0e802ae50ae555be7177))



## [3.3.4](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@3.3.3...@bluelovers/tsdx@3.3.4) (2024-02-25)



### 🐛　Bug Fixes

* typescript can't output `await import` with `commonjs` ([6134005](https://github.com/bluelovers/tsdx/commit/61340057fbde22c1489978bec66411989ad2035d))
* wrong async loadTsdxConfig ([367d333](https://github.com/bluelovers/tsdx/commit/367d333f4066046ae9ce0d480df36216e168a79b))


### ✨　Features

* support tsdx.config {.js,.cjs,.mjs} ([77c93d9](https://github.com/bluelovers/tsdx/commit/77c93d957cb0f847ea205245a5f066139fe425c2))


### 📦　Code Refactoring

* loadTsdxConfig ([db76433](https://github.com/bluelovers/tsdx/commit/db76433e62c89d5bececae58f812fb241b236be9))



## [3.3.3](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@3.3.2...@bluelovers/tsdx@3.3.3) (2024-02-24)



### 🐛　Bug Fixes

* no-throw-when-check ([f7047d2](https://github.com/bluelovers/tsdx/commit/f7047d276b4597db0232ea591513af2a7b6e8e84))



## [3.3.2](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@3.3.1...@bluelovers/tsdx@3.3.2) (2024-02-21)



### ✨　Features

* normalizeBundlerConfig ([4f6c9db](https://github.com/bluelovers/tsdx/commit/4f6c9db18719ed390658e86d7554a4658915051f))



## [3.3.1](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@3.3.0...@bluelovers/tsdx@3.3.1) (2024-02-17)

**Note:** Version bump only for package @bluelovers/tsdx





# [3.3.0](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@3.2.6...@bluelovers/tsdx@3.3.0) (2024-02-17)



### 🐛　Bug Fixes

* better support for dts-bundle-generator ([6b0a142](https://github.com/bluelovers/tsdx/commit/6b0a142ca06eae34d598fc37ef3ee1ccede4e033))


### 📦　Code Refactoring

* update test ([cdecff6](https://github.com/bluelovers/tsdx/commit/cdecff610428834286d3251da43bf7c37d176e96))


### 📌　Dependencies

* update deps ([90b946a](https://github.com/bluelovers/tsdx/commit/90b946a7a990dedc44d680f3a811547982b6bfd9))


### 🔖　Miscellaneous

* . ([d87c79b](https://github.com/bluelovers/tsdx/commit/d87c79b59c407dec676aa1e456f3d5369130121b))
* . ([143ebb3](https://github.com/bluelovers/tsdx/commit/143ebb3c7c1ae6d3c956ef4256878831cbcf8a29))



## [3.2.6](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@3.2.5...@bluelovers/tsdx@3.2.6) (2023-10-21)



### ✨　Features

* update jest ([8631295](https://github.com/bluelovers/tsdx/commit/86312955b5bfb642dee4463bf65f3f56afbb4b37))



## [3.2.5](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@3.2.4...@bluelovers/tsdx@3.2.5) (2023-10-21)



### ✨　Features

* update jest ([6cf029b](https://github.com/bluelovers/tsdx/commit/6cf029ba5445efed71c4a35cd75dbc39b8459eb7))


### 🔖　Miscellaneous

* . ([14f88d7](https://github.com/bluelovers/tsdx/commit/14f88d7eaedadfb1bd9c41b940e7a422c6bab2d4))



## [3.2.4](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@3.2.2...@bluelovers/tsdx@3.2.4) (2023-10-20)



### 🐛　Bug Fixes

* 防止 declaration 無效 ([28e02bb](https://github.com/bluelovers/tsdx/commit/28e02bb81cf1a91763c6d675223cf7430a9addd7))


### ✨　Features

* 永遠讓 esm 第一個編譯 ([d75f850](https://github.com/bluelovers/tsdx/commit/d75f850857ad2aa8209498b0efd1b2878d6aeb77))


### ♻️　Chores

* relativeApp ([5468ee5](https://github.com/bluelovers/tsdx/commit/5468ee5c51c803dbbfd7d4828f1a7bd87ced57c9))



## [3.2.2](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@3.2.1...@bluelovers/tsdx@3.2.2) (2023-10-19)


### BREAKING CHANGES

* 修正 rollup-plugin-typescript2@>=0.35 不支援 build-lazy-cjs 的問題



### 🐛　Bug Fixes

* 修正 rollup-plugin-typescript2@>=0.35 不支援 build-lazy-cjs 的問題 ([0e10923](https://github.com/bluelovers/tsdx/commit/0e109231e59effde4675fa02c2d390429e630fa4))



## [3.2.1](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@3.2.0...@bluelovers/tsdx@3.2.1) (2023-10-18)


### BREAKING CHANGES

* handleTsconfigPath
* update eslint
* use `inputSourceMap`



### 📦　Code Refactoring

* refactor and fix test and deps ([734e3f5](https://github.com/bluelovers/tsdx/commit/734e3f5c993d5322e97caeec9c2a8b49b1220882))
* handleTsconfigPath ([fed9a7d](https://github.com/bluelovers/tsdx/commit/fed9a7dbd1047ed4a1c91e07b2d3edffaea1e948))
* update eslint ([405f2f6](https://github.com/bluelovers/tsdx/commit/405f2f648121c9a8421b7100a67b061d45902139))
* use `inputSourceMap` ([d538ab8](https://github.com/bluelovers/tsdx/commit/d538ab82b18cc526ea85580a4ccfb44471b80409))


### ♻️　Chores

* display task info ([012c253](https://github.com/bluelovers/tsdx/commit/012c253a9a636cf77976c5fda694432ac16347f5))


### 📌　Dependencies

* update deps ([425b06f](https://github.com/bluelovers/tsdx/commit/425b06f5095e15ed7fc206458fd0656070731620))



# [3.2.0](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@3.1.3...@bluelovers/tsdx@3.2.0) (2023-10-15)

**Note:** Version bump only for package @bluelovers/tsdx





## [3.1.3](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@3.1.2...@bluelovers/tsdx@3.1.3) (2022-12-31)

**Note:** Version bump only for package @bluelovers/tsdx





## [3.1.2](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@3.1.1...@bluelovers/tsdx@3.1.2) (2022-12-31)



### 🐛　Bug Fixes

* '--resolveJsonModule' cannot be specified when 'moduleResolution' is set to 'classic' ([a7fac3c](https://github.com/bluelovers/tsdx/commit/a7fac3cd3cfa523cfc237555230206ef3470c029))


### 📌　Dependencies

* update deps ([9e92995](https://github.com/bluelovers/tsdx/commit/9e929950aedf8aaae279880492f2a8c136fa68fa))



## [3.1.1](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@3.0.7...@bluelovers/tsdx@3.1.1) (2022-12-03)


### BREAKING CHANGES

* allow specify target node version
* disable @babel/plugin-proposal-nullish-coalescing-operator



### ✨　Features

* allow specify target node version ([112e645](https://github.com/bluelovers/tsdx/commit/112e645624803e762b9e2e4c9470c8f3ad313ada))
* disable @babel/plugin-proposal-nullish-coalescing-operator ([eeee090](https://github.com/bluelovers/tsdx/commit/eeee090be22b62f09ded90c76970bb624cebc0d8))



## [3.0.7](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@3.0.6...@bluelovers/tsdx@3.0.7) (2022-10-27)



### 🔖　Miscellaneous

* . ([90ef800](https://github.com/bluelovers/tsdx/commit/90ef8004e954d6ab7667dc74074fd09af37cf902))



## [3.0.6](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@3.0.5...@bluelovers/tsdx@3.0.6) (2022-10-27)



### 📦　Code Refactoring

* code splitting to @ts-type/tsdx-extensions-by-format ([ac0917d](https://github.com/bluelovers/tsdx/commit/ac0917d70ff022d5d14aa20de52523062e7a36cb))


### 📌　Dependencies

* update deps ([89bb54f](https://github.com/bluelovers/tsdx/commit/89bb54fb39f15662d5464ca93cf7431d08e57166))



## [3.0.5](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@3.0.4...@bluelovers/tsdx@3.0.5) (2022-10-24)

**Note:** Version bump only for package @bluelovers/tsdx





## [3.0.4](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@3.0.3...@bluelovers/tsdx@3.0.4) (2022-10-23)



### 🐛　Bug Fixes

* support input entry without ext ([c51b42f](https://github.com/bluelovers/tsdx/commit/c51b42f658e003e24c3490e8189e2efe01781c1b))



## [3.0.3](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@3.0.2...@bluelovers/tsdx@3.0.3) (2022-10-14)



### ✨　Features

* update typescript options ([bec0430](https://github.com/bluelovers/tsdx/commit/bec0430fccc01cf38e86f9ee8b28cd59aa4aa9d1))



## [3.0.2](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@3.0.1...@bluelovers/tsdx@3.0.2) (2022-10-11)



### 🐛　Bug Fixes

* beautify ([369a64b](https://github.com/bluelovers/tsdx/commit/369a64b8c701e8f8447b384c9e3b4e31557be89a))



## [3.0.1](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@2.4.4...@bluelovers/tsdx@3.0.1) (2022-10-11)


### BREAKING CHANGES

* beautify and change cjs entry



### ✨　Features

* beautify and change cjs entry ([0f1dd00](https://github.com/bluelovers/tsdx/commit/0f1dd00bfa2a5505f71a5ae6a524887f57c74dae))



## [2.4.4](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@2.4.3...@bluelovers/tsdx@2.4.4) (2022-10-11)



### 🐛　Bug Fixes

* avoid check type error out of input files ([a9a8aec](https://github.com/bluelovers/tsdx/commit/a9a8aec7358c289fe0b789d5c4ec65bf12e9f852))
* avoid check type error out of input files ([8c30bad](https://github.com/bluelovers/tsdx/commit/8c30bad85c2bb57abb7ee1258c53d60e94acd772))


### ✨　Features

* add `__TSDX_FORMAT__` ([8ccbb7b](https://github.com/bluelovers/tsdx/commit/8ccbb7ba993b3d1230ca9a666c84827d73863058))


### 📌　Dependencies

* update deps ([750db43](https://github.com/bluelovers/tsdx/commit/750db433d1f8194b2dceee3f07deb64f66cecc83))


### 🔖　Miscellaneous

* . ([7837a8d](https://github.com/bluelovers/tsdx/commit/7837a8daec7465cbecbfc444e7cb89a7e74f36b6))



## [2.4.3](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@2.4.2...@bluelovers/tsdx@2.4.3) (2022-09-10)



### ✨　Features

* print more info ([5bc458d](https://github.com/bluelovers/tsdx/commit/5bc458d355f1ddf93408b8d9fd5bad4453eaa017))


### 📌　Dependencies

* update deps ([08d7664](https://github.com/bluelovers/tsdx/commit/08d7664438c9d9933ab6412df218406d81a9ebc9))



## [2.4.2](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@2.3.1...@bluelovers/tsdx@2.4.2) (2022-08-28)



### ✨　Features

* use `v8-compile-cache` ([b27d2c4](https://github.com/bluelovers/tsdx/commit/b27d2c45f676747267a3a5983359b6ff2ed6a67e))
* set `sourceType` as `unambiguous` ([6a015ed](https://github.com/bluelovers/tsdx/commit/6a015edec20aeb1d4419196bce0440f88a871e89))
* support typescript `export =` ([afe3992](https://github.com/bluelovers/tsdx/commit/afe399241156ec211e83b6aa3dc31409a7452cd0))
* support `.umd.ts` or `.umd.js` ([b05ae32](https://github.com/bluelovers/tsdx/commit/b05ae32d4e8154f6bdb5baf7ac1c90ee6fcd03d0))
* **rollup:** set `transformMixedEsModules` = true ([b328a63](https://github.com/bluelovers/tsdx/commit/b328a635b3642473e344b5cb8814a145fe4dc5d8))


### ♻️　Chores

* update yarn.lock ([a89ea0f](https://github.com/bluelovers/tsdx/commit/a89ea0f4bf1d624f738455782609532fc227adff))
* **release:** publish ([d0cd69c](https://github.com/bluelovers/tsdx/commit/d0cd69cbf122fae9f943b886f231485e3108bbb5))



## [2.4.1](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@2.3.1...@bluelovers/tsdx@2.4.1) (2022-08-27)



### ✨　Features

* use `v8-compile-cache` ([b27d2c4](https://github.com/bluelovers/tsdx/commit/b27d2c45f676747267a3a5983359b6ff2ed6a67e))
* set `sourceType` as `unambiguous` ([6a015ed](https://github.com/bluelovers/tsdx/commit/6a015edec20aeb1d4419196bce0440f88a871e89))
* support typescript `export =` ([afe3992](https://github.com/bluelovers/tsdx/commit/afe399241156ec211e83b6aa3dc31409a7452cd0))
* support `.umd.ts` or `.umd.js` ([b05ae32](https://github.com/bluelovers/tsdx/commit/b05ae32d4e8154f6bdb5baf7ac1c90ee6fcd03d0))
* **rollup:** set `transformMixedEsModules` = true ([b328a63](https://github.com/bluelovers/tsdx/commit/b328a635b3642473e344b5cb8814a145fe4dc5d8))



## [2.3.1](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@2.2.6...@bluelovers/tsdx@2.3.1) (2022-08-21)


### 🐛　Bug Fixes

* await ([5ce10d5](https://github.com/bluelovers/tsdx/commit/5ce10d5d07ecf93a6b8e7c4371a77bf91ae32753))


### ✨　Features

* support detect entry by format ([c19b1b6](https://github.com/bluelovers/tsdx/commit/c19b1b60406bff260ec05201baf23ebf421671e5))


### 📦　Code Refactoring

* code splitting ([0c866c1](https://github.com/bluelovers/tsdx/commit/0c866c1d4a33a064423c453fac5a722ff21005c4))


### 📌　Dependencies

* update deps ([73dad84](https://github.com/bluelovers/tsdx/commit/73dad840dfeb4dff39a27a1225e9fb1be6874bb5))


### 🔖　Miscellaneous

* . ([22fb7c6](https://github.com/bluelovers/tsdx/commit/22fb7c64ed0ac10c5bd4170896b4cad8270d1536))





## [2.2.9](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@2.2.6...@bluelovers/tsdx@2.2.9) (2022-08-20)


### 📌　Dependencies

* update deps ([73dad84](https://github.com/bluelovers/tsdx/commit/73dad840dfeb4dff39a27a1225e9fb1be6874bb5))





## [2.2.6](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@2.2.5...@bluelovers/tsdx@2.2.6) (2022-07-29)


### 🔖　Miscellaneous

* . ([4fc751d](https://github.com/bluelovers/tsdx/commit/4fc751d8b7df42dfdb5f56e7d29b222a7b999b4d))





## [2.2.5](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@2.2.4...@bluelovers/tsdx@2.2.5) (2022-06-27)


### ✨　Features

* not allow set name = 'index' ([aed6cef](https://github.com/bluelovers/tsdx/commit/aed6cef36b1783c22113bf558107730f9a7d6596))





## [2.2.4](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@2.2.3...@bluelovers/tsdx@2.2.4) (2022-06-23)


### 🐛　Bug Fixes

* check entry file exists ([3f529ac](https://github.com/bluelovers/tsdx/commit/3f529ac7ab2e64ed7faa991cc9526182397bb869))


### ♻️　Chores

* **deps:** update deps ([59cf170](https://github.com/bluelovers/tsdx/commit/59cf1706ab674778c255b56a94c52b7b314f767f))





## [2.2.3](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@2.2.2...@bluelovers/tsdx@2.2.3) (2022-06-09)

**Note:** Version bump only for package @bluelovers/tsdx





## [2.2.2](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@2.2.1...@bluelovers/tsdx@2.2.2) (2022-06-06)


### 🐛　Bug Fixes

* 修正 `writeCjsEntryFile` 沒有優先使用 `outputName` 的問題 ([d0dd427](https://github.com/bluelovers/tsdx/commit/d0dd427681089c22fb084486d5f27fd342aee27e))


### ♻️　Chores

* **deps:** update deps ([497b439](https://github.com/bluelovers/tsdx/commit/497b439f784ca122d9d54381246a7bfa7df9dcb9))





## [2.2.1](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@2.1.6...@bluelovers/tsdx@2.2.1) (2022-05-22)


### ♻️　Chores

* **deps:** use jest 28 ([28e4dcd](https://github.com/bluelovers/tsdx/commit/28e4dcd117f1800ef5da62d6721b0a646a2fab8f))





## [2.1.6](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@2.1.5...@bluelovers/tsdx@2.1.6) (2022-04-11)


### ✨　Features

* **opts:** use `objectGuards` ([26188b2](https://github.com/bluelovers/tsdx/commit/26188b2dd640b0baac75455055882ba4832ca06e))





## [2.1.5](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@2.1.4...@bluelovers/tsdx@2.1.5) (2022-04-11)


### ✨　Features

* **opts:** split `name` and `outputName` , update rollup config ([4e47065](https://github.com/bluelovers/tsdx/commit/4e470657bc62c9dcc155bf60ac7840be4b9067d8))





## [2.1.4](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@2.1.3...@bluelovers/tsdx@2.1.4) (2022-02-20)


### ✨　Features

* build `umd` by default ([8f26d4c](https://github.com/bluelovers/tsdx/commit/8f26d4c58fcf859b8102611cda8f25fd84ed2ab8))





## [2.1.3](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@2.1.2...@bluelovers/tsdx@2.1.3) (2022-02-11)


### 🐛　Bug Fixes

* (terser plugin) DefaultsError: `keep_infinity` is not a supported option ([26e333b](https://github.com/bluelovers/tsdx/commit/26e333b78cf2135bc551bd1437ae2b1f2222d54e))


### 🔖　Miscellaneous

* . ([69e7d9c](https://github.com/bluelovers/tsdx/commit/69e7d9c9524318799281f706c7d7fa801bb42df0))





## [2.1.2](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@2.1.1...@bluelovers/tsdx@2.1.2) (2022-02-06)


### ✨　Features

* support `dts build --noClean` (fixes [#103](https://github.com/bluelovers/tsdx/issues/103)) ([#105](https://github.com/bluelovers/tsdx/issues/105)) ([e059099](https://github.com/bluelovers/tsdx/commit/e059099c59502c6c454ec917dc2f9de79db29f68))


### 🔖　Miscellaneous

* . ([71d414a](https://github.com/bluelovers/tsdx/commit/71d414aaabb42cd4be6cd5375d56a7e6035a90fd))





## [2.1.1](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@2.0.1...@bluelovers/tsdx@2.1.1) (2021-12-10)


### ✨　Features

* support minify esm ([4e059ac](https://github.com/bluelovers/tsdx/commit/4e059ac6530e5f5a2c9e3e4df15606e8f02fc412))





## [2.0.1](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@1.1.4...@bluelovers/tsdx@2.0.1) (2021-12-06)


### 📦　Code Refactoring

* change ext to cjs mjs ([0a03787](https://github.com/bluelovers/tsdx/commit/0a03787a1e8d9325da9db136ad12e7896d24587c))


### BREAKING CHANGE

* change ext to cjs mjs





## [1.1.4](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@1.1.3...@bluelovers/tsdx@1.1.4) (2021-11-23)


### ✨　Features

* **cli:** support more dts-bundle-generator cli options ([1dba65a](https://github.com/bluelovers/tsdx/commit/1dba65af5901e0e529d81a78f8b5da90c540bda7))





## [1.1.3](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@1.1.2...@bluelovers/tsdx@1.1.3) (2021-11-23)


### 🐛　Bug Fixes

* https://github.com/bluelovers/tsdx/issues/2 ([d2c3ff1](https://github.com/bluelovers/tsdx/commit/d2c3ff1405331c801a9f77508604f0b0a27e7752))
* **cli:** fix bug of tsdx dts and better message ([fd4577c](https://github.com/bluelovers/tsdx/commit/fd4577c1d0381ee2c564af3b90b978458e08b06a))


### 📦　Code Refactoring

* update import ([5a95f09](https://github.com/bluelovers/tsdx/commit/5a95f097b2b5c449377e8d0a1926839cbbdcab59))





## [1.1.2](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@1.1.1...@bluelovers/tsdx@1.1.2) (2021-11-21)


### 🐛　Bug Fixes

* get bin path ([cd2756c](https://github.com/bluelovers/tsdx/commit/cd2756ca7e1aca453676373f1e2e831e629aff0b))





## [1.1.1](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@1.0.2...@bluelovers/tsdx@1.1.1) (2021-11-21)


### ✨　Features

* **cli:** Run DTS Bundle Generator ([eab3950](https://github.com/bluelovers/tsdx/commit/eab3950ff47c4b4b3edfbac18df94c1a02721e27))





## [1.0.2](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@1.0.1...@bluelovers/tsdx@1.0.2) (2021-11-21)


### ✨　Features

* tweak default configuration ([4d57e9d](https://github.com/bluelovers/tsdx/commit/4d57e9d1819913af95086c951fe226179cf03c11))
* optimizeConstEnums => true ([4cbb6fb](https://github.com/bluelovers/tsdx/commit/4cbb6fbdb45e0766115bcbfde99f58d50277b1e2))


### 📦　Code Refactoring

* update import ([30f9355](https://github.com/bluelovers/tsdx/commit/30f935593752790428442baee9b542f87299498a))





## [1.0.1](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@0.14.14...@bluelovers/tsdx@1.0.1) (2021-11-17)


### ♻️　Chores

* update deps and node 17 ([216b2d3](https://github.com/bluelovers/tsdx/commit/216b2d39075b5443840d8b4691c3df198d5ae31d))





## [0.14.14](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@0.14.10...@bluelovers/tsdx@0.14.14) (2021-07-01)


### ♻️　Chores

* **deps:** add `@yarn-tool/require-resolve` , `dts-bundle-generator` ([4f3f58f](https://github.com/bluelovers/tsdx/commit/4f3f58fc248e7fec680c13836c82489dcca6e1f0))





## [0.14.10](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@0.14.9...@bluelovers/tsdx@0.14.10) (2021-07-01)


### 🐛　Bug Fixes

* avoid build Nullish Coalescing ([5d05924](https://github.com/bluelovers/tsdx/commit/5d05924fef27ef447acef6536263c1155d5a279d))


### ✨　Features

* remove `loose: true` ([c3e5e8e](https://github.com/bluelovers/tsdx/commit/c3e5e8e74e9ad3a9949cc3147ae3717f4c3b336d))


### ♻️　Chores

* **deps:** update deps ([9b7b2b0](https://github.com/bluelovers/tsdx/commit/9b7b2b01b4a7ad17b8bd5aac22e528fb3fe347a9))





## [0.14.9](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@0.14.8...@bluelovers/tsdx@0.14.9) (2021-06-28)

**Note:** Version bump only for package @bluelovers/tsdx





## [0.14.8](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@0.14.7...@bluelovers/tsdx@0.14.8) (2021-06-28)

**Note:** Version bump only for package @bluelovers/tsdx





## [0.14.7](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@0.14.6...@bluelovers/tsdx@0.14.7) (2021-06-28)

**Note:** Version bump only for package @bluelovers/tsdx





## [0.14.6](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@0.14.5...@bluelovers/tsdx@0.14.6) (2021-06-28)


### ✨　Features

* update terser and typescript default config ([cc9ec61](https://github.com/bluelovers/tsdx/commit/cc9ec61f686ba7c96db325e19ac8d98a886041a8))





## [0.14.5](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@0.14.4...@bluelovers/tsdx@0.14.5) (2021-06-28)

**Note:** Version bump only for package @bluelovers/tsdx





## [0.14.4](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@0.14.3...@bluelovers/tsdx@0.14.4) (2021-06-27)


### ✨　Features

* add github coverage ([36a3bdf](https://github.com/bluelovers/tsdx/commit/36a3bdfb2773ca6d7d5c9f0e64331990cb992a95))





## [0.14.3](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@0.14.2...@bluelovers/tsdx@0.14.3) (2021-06-27)

**Note:** Version bump only for package @bluelovers/tsdx





## [0.14.2](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@0.14.1-dev.20210610...@bluelovers/tsdx@0.14.2) (2021-06-27)


### ✨　Features

* Transform TypeScript const enums ([0cf79c3](https://github.com/bluelovers/tsdx/commit/0cf79c361f71519eb5c497589f516aaec4e108cb))


### ♻️　Chores

* **deps:** update deps ([b06231c](https://github.com/bluelovers/tsdx/commit/b06231cbecbef963ef8f7936491ed2124c1b31d6))





## [0.14.1-dev.20210610](https://github.com/bluelovers/tsdx/compare/@bluelovers/tsdx@0.14.1-dev.20210607...@bluelovers/tsdx@0.14.1-dev.20210610) (2021-06-09)


### ✨　Features

* use `@bluelovers/tsconfig/tsdx/index.json` ([10e353d](https://github.com/bluelovers/tsdx/commit/10e353d220b7476d773d39b52bf637d155068adc))


### 🔖　Miscellaneous

* . ([fa0f268](https://github.com/bluelovers/tsdx/commit/fa0f268f0fdbe220201f7e5216a5588482528fdb))





## 0.14.1-dev.20210607 (2021-06-07)


### 🐛　Bug Fixes

* terser sourcemap ([4b34cc8](https://github.com/bluelovers/tsdx/commit/4b34cc8a7ca4679c9bf427a7b6cbbf9267f2bb73))
* use @babel/preset-typescript for fix emit code ([7adbcad](https://github.com/bluelovers/tsdx/commit/7adbcad19bc2063d6c862d21021a7cab7f061383))
* relative links in website to absolute links ([#923](https://github.com/bluelovers/tsdx/issues/923)) ([6078acb](https://github.com/bluelovers/tsdx/commit/6078acb6d48975922b7cfb0a0e2753fd31ed3d84))


### ✨　Features

* support yarn-tool ([68aad20](https://github.com/bluelovers/tsdx/commit/68aad20f5b1b0b4bf8d64d9d67f52a9717c33b03))
* support skip install deps https://github.com/formium/tsdx/issues/1035 ([541b30d](https://github.com/bluelovers/tsdx/commit/541b30d99007c52be011992dc9e862084bcaeb09))


### 📦　Code Refactoring

* use @ts-type/package-dts/package-json ([12090b5](https://github.com/bluelovers/tsdx/commit/12090b52f755f51de6160a7b59ed4ebf7e037e06))
* be more descriptive than "blah", "foo", "bar" in tests ([26c56a7](https://github.com/bluelovers/tsdx/commit/26c56a7cec6f786f0a6b586e2f0cc0c29a5e3035))
* use a less noisy side-effect for async regression test ([fcd2639](https://github.com/bluelovers/tsdx/commit/fcd26390a22a3b83086977b15c3d0a735ad52c63))
* move unbundled regenerator test to build-options ([6ad18ba](https://github.com/bluelovers/tsdx/commit/6ad18ba6c242617a54d5e1272c7e18d1c3fcc1e8))


### 📚　Documentation

* add felixmosh as a contributor ([#924](https://github.com/bluelovers/tsdx/issues/924)) ([995099f](https://github.com/bluelovers/tsdx/commit/995099fd1d60104bca9ba334f8cd8c0835122840))


### 🛠　Build System

* update deps ([bc51cf6](https://github.com/bluelovers/tsdx/commit/bc51cf69a653f933a0023ea6eae392c3cace8acd))


### ♻️　Chores

* update template ([a94fbaf](https://github.com/bluelovers/tsdx/commit/a94fbaf3b74475d3b205aa176c07127999b9dc80))


### 🔖　Miscellaneous

* Add formium discord badge ([462af2d](https://github.com/bluelovers/tsdx/commit/462af2d002987f985695b98400e0344b8f2754b7))
* ignore dependabot for peer dependencies ([#904](https://github.com/bluelovers/tsdx/issues/904)) ([569c3ed](https://github.com/bluelovers/tsdx/commit/569c3ed36863d0cbe3f869f397d1852beefd8d5d))
* refactor/test: test for correctness of syntax, not just parsing ([30d69d9](https://github.com/bluelovers/tsdx/commit/30d69d9378bf72ac8c65e6aac72873d01ff24030))
* fix/docs: basic README should reference .ts, not .tsx files ([1c14079](https://github.com/bluelovers/tsdx/commit/1c14079a7c08e5cd6f3f62ff2ad0eda3b4ed1800))



## 0.14.1 "🔖　Miscellaneous" (2020-10-13)


### 🐛　Bug Fixes

* don't replace lodash/fp imports with lodash-es/fp ([8b91c74](https://github.com/bluelovers/tsdx/commit/8b91c747c2235ed4fbf853a39fb6800cbf70b2b3))


### 📚　Documentation

* add tanem as a contributor ([#902](https://github.com/bluelovers/tsdx/issues/902)) ([81c8b2d](https://github.com/bluelovers/tsdx/commit/81c8b2db4c62ef40a25e058fcc55dc8553d18121))
* add altrim as a contributor ([#895](https://github.com/bluelovers/tsdx/issues/895)) ([d292dd9](https://github.com/bluelovers/tsdx/commit/d292dd992ce9659566c41385ffbf640736717eb3))
* add ludofischer as a contributor ([#894](https://github.com/bluelovers/tsdx/issues/894)) ([da53ea8](https://github.com/bluelovers/tsdx/commit/da53ea8f2e9e0fc6c782154bdde1d5bdf03036d1))


### 🚨　Tests

* add a smoke test that builds _all_ formats ([e2f1b76](https://github.com/bluelovers/tsdx/commit/e2f1b76d0fd0b574c1b9764f7150a8eb2ff5b17f))
* ensure lodash-es replacement is done properly ([9c4ce68](https://github.com/bluelovers/tsdx/commit/9c4ce68bbbd8ae06414b68f33ffcb9ddc27e75d8))


### 🔖　Miscellaneous

* v0.14.1 ([64c5094](https://github.com/bluelovers/tsdx/commit/64c50943905c983c98613944d50c20565efe6691))
* fix/deps: upgrade rpts2 to fix cache issue ([eaa1c3b](https://github.com/bluelovers/tsdx/commit/eaa1c3b590ee7882487a7f250003eb0f5f79a770))
* Create CODE_OF_CONDUCT.md (#899) ([e3e80d6](https://github.com/bluelovers/tsdx/commit/e3e80d61574888a5c133fbd042a28373a79ad1b9)), closes [#899](https://github.com/bluelovers/tsdx/issues/899)
* Use compatible eslint-config-react-app and eslint-plugin-react-hooks. (#890) ([57f7dcc](https://github.com/bluelovers/tsdx/commit/57f7dcc9b8e6252b32582b0f1bc37b8dcd44336b)), closes [#890](https://github.com/bluelovers/tsdx/issues/890) [/github.com/facebook/create-react-app/blob/d2f813f8897ffcd2f0b0d2da75d0c44924c92f4d/packages/eslint-config-react-app/package.json#L26](https://github.com//github.com/facebook/create-react-app/blob/d2f813f8897ffcd2f0b0d2da75d0c44924c92f4d/packages/eslint-config-react-app/package.json/issues/L26)



# 0.14.0 "🔖　Miscellaneous" (2020-09-21)


### 🐛　Bug Fixes

* use @bahmutov/npm-install in templates' CI ([f109fe9](https://github.com/bluelovers/tsdx/commit/f109fe96884874c50cb8291d4d5233aa54367594))


### ✨　Features

* type-check stories during Storybook build ([#876](https://github.com/bluelovers/tsdx/issues/876)) ([f1ddccb](https://github.com/bluelovers/tsdx/commit/f1ddccb86907e4ce6a1ffa856af860488dd0e001))
* add test matrix to all templates' CI ([8449699](https://github.com/bluelovers/tsdx/commit/8449699202c280646c47cf0a45274ca023e05b5f))
* add noEmit to templates' tsconfigs ([c802b8b](https://github.com/bluelovers/tsdx/commit/c802b8bf997f8071e482b3d08bc76d775c4b2ea3))
* add skipLibCheck and forceConsistentCasingInFileNames ([e0f79fe](https://github.com/bluelovers/tsdx/commit/e0f79fe4b7e5d42bb58f3cbdeec4386180d73b8e))
* add size-limit bundle size analysis tool to templates ([#705](https://github.com/bluelovers/tsdx/issues/705)) ([2938ed9](https://github.com/bluelovers/tsdx/commit/2938ed91e71d4cbcde6b5d692254b920b28a0003))


### 📚　Documentation

* add felixmosh as a contributor ([#883](https://github.com/bluelovers/tsdx/issues/883)) ([427e5ad](https://github.com/bluelovers/tsdx/commit/427e5adccf63c557019046dde5d08707f39b64ea))
* remove reference to Node 10+ req for create ([#881](https://github.com/bluelovers/tsdx/issues/881)) ([a95d2d8](https://github.com/bluelovers/tsdx/commit/a95d2d8ec2b214ba50590a1905c60ff4dee771f9))
* add vladdy-moses as a contributor ([#877](https://github.com/bluelovers/tsdx/issues/877)) ([7edf7ea](https://github.com/bluelovers/tsdx/commit/7edf7eabc19fd6e6f637b50d07a83f4db32370be))
* add in19farkt as a contributor ([#875](https://github.com/bluelovers/tsdx/issues/875)) ([ade9483](https://github.com/bluelovers/tsdx/commit/ade94836b3ab8074d06c5d1c5ea96e866daa987c))
* add CyriacBr as a contributor ([#874](https://github.com/bluelovers/tsdx/issues/874)) ([0032086](https://github.com/bluelovers/tsdx/commit/00320863437d18f772d7c6686a52c4b32884a45b))
* add seungdols as a contributor ([#873](https://github.com/bluelovers/tsdx/issues/873)) ([ae15bd3](https://github.com/bluelovers/tsdx/commit/ae15bd3d603c18d5e65ea710815dca18f00b8434))
* add hb-seb as a contributor ([#872](https://github.com/bluelovers/tsdx/issues/872)) ([33c8317](https://github.com/bluelovers/tsdx/commit/33c8317aed0be7637a31aa36583755ae69e9643c))
* add KATT as a contributor ([#868](https://github.com/bluelovers/tsdx/issues/868)) ([f6c296a](https://github.com/bluelovers/tsdx/commit/f6c296a658687d557c8d19706a058a5656768b33))
* add thany as a contributor ([#867](https://github.com/bluelovers/tsdx/issues/867)) ([d996a0e](https://github.com/bluelovers/tsdx/commit/d996a0e0bbaf731610436e5eec1b4bd446983132))
* capitalize 'S' in TypeScript ([#752](https://github.com/bluelovers/tsdx/issues/752)) ([da4b189](https://github.com/bluelovers/tsdx/commit/da4b1897972c391467b9aa7e1b84a27713592f1b))
* add orta as a contributor ([#866](https://github.com/bluelovers/tsdx/issues/866)) ([198c16f](https://github.com/bluelovers/tsdx/commit/198c16f98ea5222a2905755625780e09580bebbd))
* add slikts as a contributor ([#865](https://github.com/bluelovers/tsdx/issues/865)) ([42f56a0](https://github.com/bluelovers/tsdx/commit/42f56a05c102c5d5f34ba3c9ab0b63a88836c2b7))
* add comment that noUnused* overlaps with an ESLint rule ([e50bc51](https://github.com/bluelovers/tsdx/commit/e50bc510d5860d8aeab960167dc7d91668376f76))
* add comments for nearly all tsconfig options in use ([10a6137](https://github.com/bluelovers/tsdx/commit/10a613749b9f82693c0a212eb8de031746b7bff4))
* add georgevarghese185 as a contributor ([#863](https://github.com/bluelovers/tsdx/issues/863)) ([22a0b7b](https://github.com/bluelovers/tsdx/commit/22a0b7b978399eaf42d83b8c0ed3412d2552b670))
* add strdr4605 as a contributor ([#860](https://github.com/bluelovers/tsdx/issues/860)) ([d4c3bb2](https://github.com/bluelovers/tsdx/commit/d4c3bb220bba4ab26545b9d1a09ef646f031bc63))
* add `patch-package` reference to Customization section ([#855](https://github.com/bluelovers/tsdx/issues/855)) ([08a8ef8](https://github.com/bluelovers/tsdx/commit/08a8ef807cd708c1b9c875eb66af19ae4f358f8d))
* update features and comparison with changes from past year ([#847](https://github.com/bluelovers/tsdx/issues/847)) ([1619bc1](https://github.com/bluelovers/tsdx/commit/1619bc19558703d6e2397192c747264e3d54fe2e))
* add kyarik as a contributor ([#845](https://github.com/bluelovers/tsdx/issues/845)) ([826cd07](https://github.com/bluelovers/tsdx/commit/826cd07b687feaac5f95cc871d84f95bf4541487))
* add andresz1 as a contributor ([#842](https://github.com/bluelovers/tsdx/issues/842)) ([aaa3dce](https://github.com/bluelovers/tsdx/commit/aaa3dcedfd073dc6bdd513eb49dcfbac3a8babe6))
* add Bnaya as a contributor ([#836](https://github.com/bluelovers/tsdx/issues/836)) ([dbdaba1](https://github.com/bluelovers/tsdx/commit/dbdaba162694949a69b8a081e3825a3a64967ccc))
* add kylemh as a contributor ([#835](https://github.com/bluelovers/tsdx/issues/835)) ([d5bbcf7](https://github.com/bluelovers/tsdx/commit/d5bbcf77baebb51275bbdbc358c83a2e799024b7))
* add HipsterBrown as a contributor ([#834](https://github.com/bluelovers/tsdx/issues/834)) ([199841d](https://github.com/bluelovers/tsdx/commit/199841dfbd64a74fe12451c2ff53f859368d4442))


### 🚨　Tests

* compatible targets shouldn't insert regeneratorRuntime ([794e5ad](https://github.com/bluelovers/tsdx/commit/794e5ad17c67861861aa2c42eb34ef05108223f3))
* add an async syntax regression test ([814c83b](https://github.com/bluelovers/tsdx/commit/814c83b4ccf7086890b7cbc33eba352976112c42))


### ⚙️　Continuous Integration

* make internal job names more consistent w/ templates' ([49a3521](https://github.com/bluelovers/tsdx/commit/49a352131ab879ffff3e39bc6f4d4fbfb05fcfd9))
* update matrix to use Node 14 instead of Node 13 ([#880](https://github.com/bluelovers/tsdx/issues/880)) ([dac1fd7](https://github.com/bluelovers/tsdx/commit/dac1fd72f234e5ae4abf606ca87a7bb3817a7518))
* add deduplicate:check script and run on precommit and CI ([22133ce](https://github.com/bluelovers/tsdx/commit/22133ce025f5f3a80cc797b15cdec3960b2ba3ae))


### 🔖　Miscellaneous

* v0.14.0 ([9cfa396](https://github.com/bluelovers/tsdx/commit/9cfa396f7df95dc44d46a096ebaeb50289af85f2))
* upgrade several more deps' majors ([#879](https://github.com/bluelovers/tsdx/issues/879)) ([a9434f9](https://github.com/bluelovers/tsdx/commit/a9434f9311a0893d32e0f3e4033a9c2fbdc5e216))
* update extractErrors plugin's evalToString file ([0e45050](https://github.com/bluelovers/tsdx/commit/0e45050d6ec94a0cfbbba4da0e7d02520050dcaf))
* update extractErrors Babel plugins to Babel 7 ([33a6bde](https://github.com/bluelovers/tsdx/commit/33a6bde9bf46b7cf577eccb60dd6583f60844d47))
* bad whitespace and Flow types in extractErrors ([2d0f279](https://github.com/bluelovers/tsdx/commit/2d0f2799a2b170f4d2922d5f2aadeff5e5bdf78b))
* add FB License header to all extractErrors code ([2caad24](https://github.com/bluelovers/tsdx/commit/2caad243705219f7aba35cf1d2d4442827da5ff5))
* Migrate from rollup-plugin-babel to @rollup/plugin-babel (#789) ([f592595](https://github.com/bluelovers/tsdx/commit/f5925953779d5f1e12b774edb3eb476960a0c966)), closes [#789](https://github.com/bluelovers/tsdx/issues/789) [/github.com/rollup/plugins/blob/master/packages/babel/CHANGELOG.md#v510](https://github.com//github.com/rollup/plugins/blob/master/packages/babel/CHANGELOG.md/issues/v510)
* Remove redundant CI=true from templates' github workflows (#870) ([6ba173f](https://github.com/bluelovers/tsdx/commit/6ba173f186d230815a21b953c6c071cb8bb4de78)), closes [#870](https://github.com/bluelovers/tsdx/issues/870)
* refactor/test: move generator test to build-default ([2f8544d](https://github.com/bluelovers/tsdx/commit/2f8544dd20fee2785471f77509431376e91d32a3))
* replace useBuiltIns with polyfill-regenerator ([6e405d5](https://github.com/bluelovers/tsdx/commit/6e405d5d8562f1fc0c545194e6ec49bc0e18f34b))
* replace async-to-promises with regenerator ([2aefc3d](https://github.com/bluelovers/tsdx/commit/2aefc3d776d7d3e0d9e645c8e5263c6623e987c9))
* multi-entry: temporarily change docs to singular "module" (#862) ([ac98a73](https://github.com/bluelovers/tsdx/commit/ac98a7378d32e99f6c320884577eb8f2a2c0b817)), closes [#862](https://github.com/bluelovers/tsdx/issues/862)
* (fix): change plugin order to make styled-components/macro work (#644) ([6d7257c](https://github.com/bluelovers/tsdx/commit/6d7257c7353026a4c87988c1aa8f074cb9e4c8f4)), closes [#644](https://github.com/bluelovers/tsdx/issues/644)
* Add `--max-warnings` flag to `tsdx lint` (#858) ([dd92fec](https://github.com/bluelovers/tsdx/commit/dd92fec21b66acb2b9418f338a36f78e6121fbd2)), closes [#858](https://github.com/bluelovers/tsdx/issues/858)
* fix/deps: dependabot YAML doesn't support anchors/aliases (#850) ([f8b8317](https://github.com/bluelovers/tsdx/commit/f8b831724c7d5a1b0b252c960c55b7813170cbe3)), closes [#850](https://github.com/bluelovers/tsdx/issues/850)
* env/deps: remove greenkeeper.json, configure dependabot.yml (#846) ([45aea66](https://github.com/bluelovers/tsdx/commit/45aea66e193f6630db031e5708962175fc031350)), closes [#846](https://github.com/bluelovers/tsdx/issues/846)
* docs/fix: missing "to" infinitive marker (#843) ([49fb303](https://github.com/bluelovers/tsdx/commit/49fb303f8032c889a26918156be3c20bfca96c90)), closes [#843](https://github.com/bluelovers/tsdx/issues/843)
* upgrade Babel preset-env, remove now redundant plugins ([#838](https://github.com/bluelovers/tsdx/issues/838)) ([8e2d750](https://github.com/bluelovers/tsdx/commit/8e2d750b18321d06963c257f771bc78a0bd3254d)), closes [/github.com/babel/babel/blob/e498bee10f0123bb208baa228ce6417542a2c3c4/packages/babel-compat-data/data/plugins.json#L24](https://github.com//github.com/babel/babel/blob/e498bee10f0123bb208baa228ce6417542a2c3c4/packages/babel-compat-data/data/plugins.json/issues/L24)
* clean/deps: remove unused Babel plugins: transform-runtime, dynamic-import (#837) ([485e04b](https://github.com/bluelovers/tsdx/commit/485e04b50850ea0f1f128a27e672d5ba174e5cc6)), closes [#837](https://github.com/bluelovers/tsdx/issues/837)
* apply yarn-deduplicate and add deduplicate script ([d053912](https://github.com/bluelovers/tsdx/commit/d05391245fa77c35a74a77e6747ee1049ae03aed))
* update react-with-storybook template for Storybook v6 (#805) ([51e47a7](https://github.com/bluelovers/tsdx/commit/51e47a79d7706210d078378f782616a8b9bcd9ce)), closes [#805](https://github.com/bluelovers/tsdx/issues/805)
* security/deps: audit fix several deps' vulnerabilities (#824) ([4966edd](https://github.com/bluelovers/tsdx/commit/4966edd65b82d0a8e1807bf82ec76e0f2dc16124)), closes [#824](https://github.com/bluelovers/tsdx/issues/824)
* (deps): upgrade to Jest 25 (#679) ([116a043](https://github.com/bluelovers/tsdx/commit/116a043a221ef5a8d8dd3db0453c0b864fe3c368)), closes [#679](https://github.com/bluelovers/tsdx/issues/679)
* (deps): upgrade several deps' majors; require Node 10+ (#678) ([e018210](https://github.com/bluelovers/tsdx/commit/e0182103dc7f78dfd110c70d854fb76a60caabf0)), closes [#678](https://github.com/bluelovers/tsdx/issues/678)
* use envinfo for getting versions in issue reports ([#820](https://github.com/bluelovers/tsdx/issues/820)) ([349f299](https://github.com/bluelovers/tsdx/commit/349f299976141c7d4f0a71b22d998319e54a3c9d)), closes [/github.com/istanbuljs/nyc/blame/00c3b3440a5b2ffe11b9c19ae4e08ad2f5b70e33/.github/ISSUE_TEMPLATE.md#L20-L23](https://github.com//github.com/istanbuljs/nyc/blame/00c3b3440a5b2ffe11b9c19ae4e08ad2f5b70e33/.github/ISSUE_TEMPLATE.md/issues/L20-L23) [/github.com/styled-components/styled-components/blame/53bc31f/.github/ISSUE_TEMPLATE.md#L34](https://github.com//github.com/styled-components/styled-components/blame/53bc31f/.github/ISSUE_TEMPLATE.md/issues/L34) [/github.com/facebook/jest/blame/4d32070/.github/ISSUE_TEMPLATE/bug.md#L35](https://github.com//github.com/facebook/jest/blame/4d32070/.github/ISSUE_TEMPLATE/bug.md/issues/L35)
* update np to fix MFA bug during publishes ([#816](https://github.com/bluelovers/tsdx/issues/816)) ([fff9a43](https://github.com/bluelovers/tsdx/commit/fff9a43d8b7cdec9f2d017e5eec085ff9c77774a))



## 0.13.3 "🔖　Miscellaneous" (2020-08-23)


### 📚　Documentation

* add devrelm as a contributor ([#777](https://github.com/bluelovers/tsdx/issues/777)) ([5e5c3f8](https://github.com/bluelovers/tsdx/commit/5e5c3f804e68609083be978a080ab905dc7ec19d))
* add jssee as a contributor ([#776](https://github.com/bluelovers/tsdx/issues/776)) ([1225a92](https://github.com/bluelovers/tsdx/commit/1225a92fd6729eab3115e3762f8c7759e17c27a1))
* add yuriy636 as a contributor ([#775](https://github.com/bluelovers/tsdx/issues/775)) ([267e488](https://github.com/bluelovers/tsdx/commit/267e48887af749be3a2dc0449250e5ed85cd5dd1))
* add dandv as a contributor ([#774](https://github.com/bluelovers/tsdx/issues/774)) ([b344c9e](https://github.com/bluelovers/tsdx/commit/b344c9e97bce3146e4d88e6fca29596b638bc685))
* add bmihelac as a contributor ([#773](https://github.com/bluelovers/tsdx/issues/773)) ([32126c3](https://github.com/bluelovers/tsdx/commit/32126c3a3ec1332ce968ddbc73382d4d374bedc8))
* add Semperia as a contributor ([f1335f1](https://github.com/bluelovers/tsdx/commit/f1335f1871b0e96b50ba83643aec20f1e1da6290))
* update org for all-contributors ([12971e5](https://github.com/bluelovers/tsdx/commit/12971e55bf65fdfd74678858be5918cac1b7511a))


### 🔖　Miscellaneous

* v0.13.3 ([eb75e1d](https://github.com/bluelovers/tsdx/commit/eb75e1dbfcfed16a3ef858892b58db4346729f42))
* remove website from greenkeeper config ([#815](https://github.com/bluelovers/tsdx/issues/815)) ([fc22471](https://github.com/bluelovers/tsdx/commit/fc22471f5d98bf1527ffe24afd50b12c1d463884))
* disable blank issues without an issue template ([#814](https://github.com/bluelovers/tsdx/issues/814)) ([0139cae](https://github.com/bluelovers/tsdx/commit/0139caec7f9aac9531d0c2fc6d6255ef43fb6c56))
* manually fix new website ESLint errors and warnings ([9fea19d](https://github.com/bluelovers/tsdx/commit/9fea19d0b432c04896832602edcbe0b08e4f02be))
* auto-fix new website formatting errors ([3dfdafb](https://github.com/bluelovers/tsdx/commit/3dfdafbd7727a3e2e7598f3b9796a7efbe160fe6))
* auto-fix help dialog formatting error ([99d982a](https://github.com/bluelovers/tsdx/commit/99d982a03842e7d06903087ce219df90fc9282d4))
* upgrade actions/cache to v2 in all templates ([#750](https://github.com/bluelovers/tsdx/issues/750)) ([984e024](https://github.com/bluelovers/tsdx/commit/984e0248bc0ad95ca3081ba471df1f20aa0f5e8a))
* Update help channels to point to formium org (#762) ([25a39cc](https://github.com/bluelovers/tsdx/commit/25a39ccca1a7158cffadd84abe6e14f4052acb85)), closes [#762](https://github.com/bluelovers/tsdx/issues/762)
* only check types once ([#758](https://github.com/bluelovers/tsdx/issues/758)) ([79dddc4](https://github.com/bluelovers/tsdx/commit/79dddc4ed6aeee89472999cede9e44ac951c548c))
* Update features.js ([f0963cb](https://github.com/bluelovers/tsdx/commit/f0963cb2d77f00bcd8606f8e4b99250972d81b02))
* Fix edit link ([e85b9ab](https://github.com/bluelovers/tsdx/commit/e85b9abce5b9db2acebe8bf3109c5be5b33e7122))
* Remove unused image ([4f6bdb4](https://github.com/bluelovers/tsdx/commit/4f6bdb463fc5708f0900ab8475cb428a9d96da4a))
* Remove docusaurus site ([1b3452b](https://github.com/bluelovers/tsdx/commit/1b3452bd6eae9a7e778d7db2282fad56549dae75))
* Put up redirect at old docs site ([5f49acd](https://github.com/bluelovers/tsdx/commit/5f49acd4305b0d0bf5dec201c9893436faeea827))
* New docs site! (#765) ([b09e195](https://github.com/bluelovers/tsdx/commit/b09e19578fbf5dedb8e8d43a9881dc914253d66e)), closes [#765](https://github.com/bluelovers/tsdx/issues/765)
* fix/help: test command no longer runs Jest in watch mode (#734) ([8b148ce](https://github.com/bluelovers/tsdx/commit/8b148cea34c1852f6fcf6e94a3758d7a9f46d9b2)), closes [#734](https://github.com/bluelovers/tsdx/issues/734)
* (fix): update messages.ts github links (#754) ([b91ab47](https://github.com/bluelovers/tsdx/commit/b91ab47e3a04e11f356f252240666b8d17c0afd8)), closes [#754](https://github.com/bluelovers/tsdx/issues/754)
* (docs): Comparison to -> with (#737) ([edcb9e7](https://github.com/bluelovers/tsdx/commit/edcb9e706d5c11f78ca9149dfd8d1196834846e2)), closes [#737](https://github.com/bluelovers/tsdx/issues/737)
* Simplify getInputs function (#745) ([14bfa39](https://github.com/bluelovers/tsdx/commit/14bfa39bc1cb920ceda51c70aa25b40f6a4768d5)), closes [#745](https://github.com/bluelovers/tsdx/issues/745)
* (fix): templates should not have baseUrl or paths set (#707) ([17ffcd2](https://github.com/bluelovers/tsdx/commit/17ffcd215f78a4e9d6936644cbeab332f6439088)), closes [#707](https://github.com/bluelovers/tsdx/issues/707)
* [docs] add homepage to package.json (#682) ([35f162a](https://github.com/bluelovers/tsdx/commit/35f162a639cd90c6eceb9626d7c240f7972e8d1c)), closes [#682](https://github.com/bluelovers/tsdx/issues/682)
* (docs): basic template README should be like React ones ([e7128f8](https://github.com/bluelovers/tsdx/commit/e7128f87b81f73a7240a54b135846089c4346adc))
* (docs): add GitHub Actions info to template CI READMEs ([effdc31](https://github.com/bluelovers/tsdx/commit/effdc315776761122c8ed04c2d9999be87a30bdb))
* (docs): remove duplicative "Using the Playground" section ([f360f9b](https://github.com/bluelovers/tsdx/commit/f360f9bb751dd0c38aff4026707e99c95147082d))
* (docs): improve consistency in template READMEs ([356bbda](https://github.com/bluelovers/tsdx/commit/356bbdab71efb8073de3fa5e2febe4328ac29f98))
* (docs): remove version/permalink refs in template READMEs ([76a0530](https://github.com/bluelovers/tsdx/commit/76a05302f0d6cb825eb4df29518a71101e383e59))
* (docs): update outdated Jest info in template READMEs ([d4ff914](https://github.com/bluelovers/tsdx/commit/d4ff914e4d77e3ea233e861e97cee187e124bf86))
* (docs): add Jest and ESLint subsections to Customization ([4e4df28](https://github.com/bluelovers/tsdx/commit/4e4df2877fe566735fc611552cb61e0c7bedec2b))
* (optim): no need for separate cacheRoot per format ([3357cbf](https://github.com/bluelovers/tsdx/commit/3357cbfff203fbc0a7ccf20fe7c8bc93f43050fa))
* (optim/fix): only emit type declarations once ([6929300](https://github.com/bluelovers/tsdx/commit/6929300b1d8dbcfe7e156b678e7012ac0868abb4))
* (clean): remove redundant tsconfig strict opts in tests (#690) ([5c73483](https://github.com/bluelovers/tsdx/commit/5c73483516d0ec49a1fd90f423bf2c65ed322856)), closes [#690](https://github.com/bluelovers/tsdx/issues/690)



## 0.13.2 "🔖　Miscellaneous" (2020-04-13)


### 📚　Documentation

* add kotarella1110 as a contributor ([#680](https://github.com/bluelovers/tsdx/issues/680)) ([51cd32f](https://github.com/bluelovers/tsdx/commit/51cd32ff088c0309c21e12d7d839ede46d76ff73))
* add rockmandash as a contributor ([#676](https://github.com/bluelovers/tsdx/issues/676)) ([92747f8](https://github.com/bluelovers/tsdx/commit/92747f8a0584c0e1cc75f016e3b36e382d856c1f))
* add ambroseus as a contributor ([#670](https://github.com/bluelovers/tsdx/issues/670)) ([72c06b9](https://github.com/bluelovers/tsdx/commit/72c06b91635d4136c01be4306d9c363eeed1282c))


### 🔖　Miscellaneous

* v0.13.2 ([3c65bdf](https://github.com/bluelovers/tsdx/commit/3c65bdf90860c45a619b8a23720e41f8e251a4ef))
* (fix/deps): semver should be a dep, not a devDep (#677) ([094fe5e](https://github.com/bluelovers/tsdx/commit/094fe5e59cd505787a363d84245b0d3e793269e3)), closes [#677](https://github.com/bluelovers/tsdx/issues/677)
* (docs/types): add comments to some remaining declarations ([72092c8](https://github.com/bluelovers/tsdx/commit/72092c8d1e7a0b6a11708fc522988041fe3f2d20))
* (deps/types/clean): remove extraneous typings ([c9a719a](https://github.com/bluelovers/tsdx/commit/c9a719a7860ce4dde1cee423caa98d4930a81754))
* (deps/clean): remove unused @types/ms devDep (#674) ([eaa5da7](https://github.com/bluelovers/tsdx/commit/eaa5da730d441c2d6fd43b1d2c5c46242423f701)), closes [#674](https://github.com/bluelovers/tsdx/issues/674)
* (clean): remove redundant tsconfig strict opts in templates (#673) ([2dd4396](https://github.com/bluelovers/tsdx/commit/2dd4396fb86b1b9bdb122595e388bfacd83cf34f)), closes [#673](https://github.com/bluelovers/tsdx/issues/673)
* (fix): @types/jest should be a dep, not a devDep (#672) ([2930943](https://github.com/bluelovers/tsdx/commit/2930943245dff4bc1b468a70d140d6201870da1e)), closes [#672](https://github.com/bluelovers/tsdx/issues/672)
* (clean): remove redundant set of watch opts (#671) ([351936e](https://github.com/bluelovers/tsdx/commit/351936e68c0f1c55ff3c82ac9d95f6f77ac4f33f)), closes [#671](https://github.com/bluelovers/tsdx/issues/671) [#130](https://github.com/bluelovers/tsdx/issues/130)



## 0.13.1 "🔖　Miscellaneous" (2020-03-29)


### 📚　Documentation

* add lookfirst as a contributor ([#651](https://github.com/bluelovers/tsdx/issues/651)) ([7364efe](https://github.com/bluelovers/tsdx/commit/7364efe5f0579d684ed19ae738aa0520b34df3e5))


### 🔖　Miscellaneous

* v0.13.1 ([f58de19](https://github.com/bluelovers/tsdx/commit/f58de19871a03c15a84bb0da1ba97b374e846c2a))
* (refactor): migrate all tests and test helper code to TS (#649) ([863c56d](https://github.com/bluelovers/tsdx/commit/863c56df448998264f770cf8edafbedd051fbc6d)), closes [#649](https://github.com/bluelovers/tsdx/issues/649)
* (fix): remove faulty tsconfig.json include of test dir (#646) ([aa09dcb](https://github.com/bluelovers/tsdx/commit/aa09dcb285763ad74efe75a6396a85cc563db407)), closes [#646](https://github.com/bluelovers/tsdx/issues/646)
* (format): format all files, not just src/ and test/ (#648) ([3cb3841](https://github.com/bluelovers/tsdx/commit/3cb384174954ebf7c59a103f6475c3f8c8bc691e)), closes [#648](https://github.com/bluelovers/tsdx/issues/648)
* (refactor): make preset-env variable naming more explicit (#643) ([477a6dd](https://github.com/bluelovers/tsdx/commit/477a6dda2d2e83dc7cfe982061cf94d729312b46)), closes [#643](https://github.com/bluelovers/tsdx/issues/643)
* (docs/fix): remove erroneous Test README sub-header ([9fde343](https://github.com/bluelovers/tsdx/commit/9fde3437c441c89e4f57c9ce89efba35ddbc9514))
* (test): ensure Babel presets are merged and applied ([ee391e4](https://github.com/bluelovers/tsdx/commit/ee391e4818fc5f67f41e856cce285fd3c756cf8c))
* (clean): remove unused test/utils/psKill and its deps ([9f559fa](https://github.com/bluelovers/tsdx/commit/9f559fa50a141cec90f83ace0c7b7c0c120aea8d))
* (fix/test): wrap shell.grep bc it shouldn't always succeed ([25587a5](https://github.com/bluelovers/tsdx/commit/25587a532b47b85af6248801e7568a75f22f4f18))
* (test): ensure a regenatorRuntime import is added ([fc4e23e](https://github.com/bluelovers/tsdx/commit/fc4e23e26b793388fd23a8e36ebf3cb9b591757d))
* (test): ensure styled-components works with TSDX ([9569d0c](https://github.com/bluelovers/tsdx/commit/9569d0cb4aaedd9caad693c8a3405bca8adf8af7))
* (refactor): move safePackageName test to a unit test dir ([9d72222](https://github.com/bluelovers/tsdx/commit/9d722229f33b2fe3c2627d702addcf2c39333a58))
* (refactor): move lint -> fixtures/lint, and the test out ([944ab02](https://github.com/bluelovers/tsdx/commit/944ab023fc0d426a0731c2dcb541f93692b6b5e3))
* (refactor): rename tests -> e2e, integration-tests -> integration ([70c8c68](https://github.com/bluelovers/tsdx/commit/70c8c68df6c676133e3200bb1da0bb0835c46332))
* (test): ensure tsdx.config.js w/ rollup-plugin-postcss works ([1e690b5](https://github.com/bluelovers/tsdx/commit/1e690b56dcfebcbc10cf3c544c422a150aabb690))
* (test): ensure --extractErrors kind of works ([7617726](https://github.com/bluelovers/tsdx/commit/76177265e6b5f272d0731b521411eec75912eccd))
* (refactor): move manual tests into integration test dir ([a43da8d](https://github.com/bluelovers/tsdx/commit/a43da8da6fa8d323997aabd4e814d2ed45979178))
* (fix/test): resolve reproducibility issues w/ execWithCache ([d234dff](https://github.com/bluelovers/tsdx/commit/d234dff5fecf2d38699401b596d6621c8bbc4c80))
* (refactor): split build tests into separate files per fixture ([05e5b64](https://github.com/bluelovers/tsdx/commit/05e5b6476c3b39b098c4f6f1546b404f8ccfa145))
* (clean): remove some unnecessary internal declarations (#637) ([985a97b](https://github.com/bluelovers/tsdx/commit/985a97b3f93dc08881c4d3fa9e3a00e67b482295)), closes [#637](https://github.com/bluelovers/tsdx/issues/637)
* (clean): remove all references to --define (#636) ([6e34b20](https://github.com/bluelovers/tsdx/commit/6e34b20c2996cee7965804236246c930e5ed810f)), closes [#636](https://github.com/bluelovers/tsdx/issues/636)



# 0.13.0 "🔖　Miscellaneous" (2020-03-20)


### 🐛　Bug Fixes

* respect custom tsconfig path for esModuleInterop ([#436](https://github.com/bluelovers/tsdx/issues/436)) ([4ec56fc](https://github.com/bluelovers/tsdx/commit/4ec56fc7ad802fbedcfb0cc500443bd34881f4c9))


### Reverts

* Revert "chore(package): update @types/jest to version 25.1.0 (#462)" (#470) ([f12fcdf](https://github.com/bluelovers/tsdx/commit/f12fcdf5091938c7a3a76eae9c3e5c14985de0b8)), closes [#462](https://github.com/bluelovers/tsdx/issues/462) [#470](https://github.com/bluelovers/tsdx/issues/470)


### 📚　Documentation

* add justingrant as a contributor ([#622](https://github.com/bluelovers/tsdx/issues/622)) ([3a6e098](https://github.com/bluelovers/tsdx/commit/3a6e09831f0c25cf8ca493a8c6ef0044fb3a5c71))
* add github as a contributor ([#616](https://github.com/bluelovers/tsdx/issues/616)) ([d4dd010](https://github.com/bluelovers/tsdx/commit/d4dd0107192301562563260ccf75d7257f67c489))
* add dependabot[bot] as a contributor ([#615](https://github.com/bluelovers/tsdx/issues/615)) ([6b9f205](https://github.com/bluelovers/tsdx/commit/6b9f205609d8057e7717aa160e1c53d2e668f005))
* add allcontributors[bot] as a contributor ([#614](https://github.com/bluelovers/tsdx/issues/614)) ([e0e1a79](https://github.com/bluelovers/tsdx/commit/e0e1a79f74a574fe1a5363e92f50c2c412a8c55d))
* add greenkeeper[bot] as a contributor ([#613](https://github.com/bluelovers/tsdx/issues/613)) ([60cc280](https://github.com/bluelovers/tsdx/commit/60cc2806422bd46f3bce89e62e0a727a21423ba8))
* add Carl-Foster as a contributor ([#611](https://github.com/bluelovers/tsdx/issues/611)) ([8b2fb0c](https://github.com/bluelovers/tsdx/commit/8b2fb0c5538760da305d36f9b3419c3829b5a2ef))
* add lpolito as a contributor ([#610](https://github.com/bluelovers/tsdx/issues/610)) ([1611158](https://github.com/bluelovers/tsdx/commit/1611158c1c93e456c6dff6b67a88c539b4223a53))
* add lookfirst as a contributor ([#609](https://github.com/bluelovers/tsdx/issues/609)) ([3558e7b](https://github.com/bluelovers/tsdx/commit/3558e7bc6ef991166eb46b47ff336cb474dba189))
* add goznauk as a contributor ([#608](https://github.com/bluelovers/tsdx/issues/608)) ([32ca779](https://github.com/bluelovers/tsdx/commit/32ca77915db5c9df500445ab78add87ea4c159e3))
* add joeflateau as a contributor ([#607](https://github.com/bluelovers/tsdx/issues/607)) ([7e4601d](https://github.com/bluelovers/tsdx/commit/7e4601d84d3138c4f1757337e0df9001cbd03586))
* add arthurdenner as a contributor ([#606](https://github.com/bluelovers/tsdx/issues/606)) ([0930aeb](https://github.com/bluelovers/tsdx/commit/0930aeb836dc09e536fa32a5f02c9eec0179a0c9))
* add techieshark as a contributor ([#605](https://github.com/bluelovers/tsdx/issues/605)) ([8ed4547](https://github.com/bluelovers/tsdx/commit/8ed454700f6b5c06d3a2cc132d9fa4d9644b3282))
* add ArnaudBarre as a contributor ([#604](https://github.com/bluelovers/tsdx/issues/604)) ([35eb230](https://github.com/bluelovers/tsdx/commit/35eb230f19b16857aa94704bfe59efce466089aa))
* add ncphillips as a contributor ([#603](https://github.com/bluelovers/tsdx/issues/603)) ([1118a53](https://github.com/bluelovers/tsdx/commit/1118a5332674a12e36e293e52b764935e5b24d50))
* add yordis as a contributor ([#602](https://github.com/bluelovers/tsdx/issues/602)) ([8bba957](https://github.com/bluelovers/tsdx/commit/8bba957748c92b9550162fca50830aa94faa0e55))
* add audiolion as a contributor ([#601](https://github.com/bluelovers/tsdx/issues/601)) ([272547e](https://github.com/bluelovers/tsdx/commit/272547e2d6e740566ac944cb4986ace23f20af91))
* add Aidurber as a contributor ([#600](https://github.com/bluelovers/tsdx/issues/600)) ([43e4e2f](https://github.com/bluelovers/tsdx/commit/43e4e2ff41ef5e6590b9d357c5d15d8fef8f7cf4))
* add mfolnovic as a contributor ([#599](https://github.com/bluelovers/tsdx/issues/599)) ([de3c565](https://github.com/bluelovers/tsdx/commit/de3c565c38239244ff2bb70ca57692f1cb3dbc8f))
* add third774 as a contributor ([#598](https://github.com/bluelovers/tsdx/issues/598)) ([109355f](https://github.com/bluelovers/tsdx/commit/109355fffba16dfa0fb4e19e180f643810e9a126))
* add elado as a contributor ([#597](https://github.com/bluelovers/tsdx/issues/597)) ([efbcfe2](https://github.com/bluelovers/tsdx/commit/efbcfe274392d8ee07ce13f557c08794cbb3fcfa))
* add wessberg as a contributor ([#596](https://github.com/bluelovers/tsdx/issues/596)) ([9702550](https://github.com/bluelovers/tsdx/commit/9702550aa38cf4a8dde4afa77442cb5a5ae4e960))
* add tunnckoCore as a contributor ([#595](https://github.com/bluelovers/tsdx/issues/595)) ([f1e06c2](https://github.com/bluelovers/tsdx/commit/f1e06c209dfe3e4dad77cfaad47a18cc9b51b2da))
* add medelman17 as a contributor ([#594](https://github.com/bluelovers/tsdx/issues/594)) ([dc871c1](https://github.com/bluelovers/tsdx/commit/dc871c15ec9a3fdf559d94b6e92009e344491ad1))
* add netzwerg as a contributor ([#593](https://github.com/bluelovers/tsdx/issues/593)) ([570ed7a](https://github.com/bluelovers/tsdx/commit/570ed7a727f5f75a1aaaa40cb112cdf32f14c90d))
* add albizures as a contributor ([#592](https://github.com/bluelovers/tsdx/issues/592)) ([47a566e](https://github.com/bluelovers/tsdx/commit/47a566efa4374685b6f9af4abe134dc40c92550a))
* add sadsa as a contributor ([#591](https://github.com/bluelovers/tsdx/issues/591)) ([1ad4787](https://github.com/bluelovers/tsdx/commit/1ad47879f2039b6732f385cbabf28f587f4b0575))
* add ccarse as a contributor ([#590](https://github.com/bluelovers/tsdx/issues/590)) ([9a11b10](https://github.com/bluelovers/tsdx/commit/9a11b10ef597211cb6a55aea9ad12e7b5098d040))
* add bbugh as a contributor ([#589](https://github.com/bluelovers/tsdx/issues/589)) ([c256093](https://github.com/bluelovers/tsdx/commit/c256093bbc65e12eecb4a14cba8c3b91948f974e))
* add wrdls as a contributor ([#588](https://github.com/bluelovers/tsdx/issues/588)) ([2277e8a](https://github.com/bluelovers/tsdx/commit/2277e8ac51154cd8324d35f2a96c85512bfc926a))
* add honzabrecka as a contributor ([#587](https://github.com/bluelovers/tsdx/issues/587)) ([4495dde](https://github.com/bluelovers/tsdx/commit/4495dde0d183664677b9e0c324008233ac467f4e))
* add leonardodino as a contributor ([#586](https://github.com/bluelovers/tsdx/issues/586)) ([dc43151](https://github.com/bluelovers/tsdx/commit/dc43151afc8f17b89bc5454813baa493f8ac0820))
* add jooohn as a contributor ([#585](https://github.com/bluelovers/tsdx/issues/585)) ([72904ca](https://github.com/bluelovers/tsdx/commit/72904ca37264db383467832184de35d92c1406de))
* add johnrjj as a contributor ([#584](https://github.com/bluelovers/tsdx/issues/584)) ([17ef158](https://github.com/bluelovers/tsdx/commit/17ef1584b5ea027f1cfa8168143a10c42f3e20c4))
* add karlhorky as a contributor ([#576](https://github.com/bluelovers/tsdx/issues/576)) ([1fe8d51](https://github.com/bluelovers/tsdx/commit/1fe8d5199fd15b52e278190280504d217a337b48))
* add dance2die as a contributor ([#575](https://github.com/bluelovers/tsdx/issues/575)) ([254783a](https://github.com/bluelovers/tsdx/commit/254783a4d32e85c707189a16853ec3068d508d8b))
* add hyanmandian as a contributor ([#574](https://github.com/bluelovers/tsdx/issues/574)) ([e0ad9cd](https://github.com/bluelovers/tsdx/commit/e0ad9cd77243c75c26ff7966395418da9874a4e9))
* add quentin-sommer as a contributor ([#573](https://github.com/bluelovers/tsdx/issues/573)) ([3a270f5](https://github.com/bluelovers/tsdx/commit/3a270f5afe7bb8d5aaaed25cf812583474891833))
* add FredyC as a contributor ([#570](https://github.com/bluelovers/tsdx/issues/570)) ([ac1fd87](https://github.com/bluelovers/tsdx/commit/ac1fd87e11f398bfee81778f171c0f60555ae679))
* add TrySound as a contributor ([#571](https://github.com/bluelovers/tsdx/issues/571)) ([ac2e80f](https://github.com/bluelovers/tsdx/commit/ac2e80ff21f34d1e64b75ec64d193d08821488bc))
* add enesTufekci as a contributor ([#569](https://github.com/bluelovers/tsdx/issues/569)) ([544cf4e](https://github.com/bluelovers/tsdx/commit/544cf4ee70e3e2350efaf178d0c39c786116f186))
* add aleclarson as a contributor ([#568](https://github.com/bluelovers/tsdx/issues/568)) ([ab213f7](https://github.com/bluelovers/tsdx/commit/ab213f778d9d5cd8799140caf530b08ea9b1a17d))
* add kirjai as a contributor ([#566](https://github.com/bluelovers/tsdx/issues/566)) ([dabc620](https://github.com/bluelovers/tsdx/commit/dabc620c9bdbc4275f8f1765ee4e7e348b7c4f9f))
* add slorber as a contributor ([#563](https://github.com/bluelovers/tsdx/issues/563)) ([78073f7](https://github.com/bluelovers/tsdx/commit/78073f7360294e49395e4154ec6af4efd77d0348))
* add a-type as a contributor ([#562](https://github.com/bluelovers/tsdx/issues/562)) ([518ef10](https://github.com/bluelovers/tsdx/commit/518ef105268e8312ade3b9a6b035c45ba06f0e88))
* add jakegavin as a contributor ([#561](https://github.com/bluelovers/tsdx/issues/561)) ([345f850](https://github.com/bluelovers/tsdx/commit/345f850a02cff1ee1fad7bd1b3faa3bc0858539b))
* add PabloSzx as a contributor ([#560](https://github.com/bluelovers/tsdx/issues/560)) ([53713aa](https://github.com/bluelovers/tsdx/commit/53713aa8415252e8aa7f0f2540817ce585db41fd))
* add hedgerh as a contributor ([#564](https://github.com/bluelovers/tsdx/issues/564)) ([c878caf](https://github.com/bluelovers/tsdx/commit/c878cafe81c8e0f2c5250036756a706eb633f4bb))
* add bastibuck as a contributor ([#559](https://github.com/bluelovers/tsdx/issues/559)) ([e72ec4e](https://github.com/bluelovers/tsdx/commit/e72ec4e8a94fc2125ea8097ddae73973746c8bcc))
* add diegohaz as a contributor ([#558](https://github.com/bluelovers/tsdx/issues/558)) ([d84756a](https://github.com/bluelovers/tsdx/commit/d84756ab0eb4bf3f5e253abd8cbdfefc63d6af77))
* add natemoo-re as a contributor ([#567](https://github.com/bluelovers/tsdx/issues/567)) ([7c1d677](https://github.com/bluelovers/tsdx/commit/7c1d677af26e317acab7470f3b6a25ea5300fedc))
* add skvale as a contributor ([#565](https://github.com/bluelovers/tsdx/issues/565)) ([68d5601](https://github.com/bluelovers/tsdx/commit/68d5601063a07b72254cac01a0412d0e8a9e8c90))
* add n3tr as a contributor ([#557](https://github.com/bluelovers/tsdx/issues/557)) ([216bb56](https://github.com/bluelovers/tsdx/commit/216bb56392adf066ea959577701314d0ca899b16))
* add justingrant as a contributor ([#554](https://github.com/bluelovers/tsdx/issues/554)) ([7102819](https://github.com/bluelovers/tsdx/commit/7102819024b09e1f37d3dc788dcd99aa6098683c))
* add aleclarson as a contributor ([#552](https://github.com/bluelovers/tsdx/issues/552)) ([0419262](https://github.com/bluelovers/tsdx/commit/0419262118f983bf52c1630fc3a635be3322419b))
* add gndelia as a contributor ([#550](https://github.com/bluelovers/tsdx/issues/550)) ([10e54d5](https://github.com/bluelovers/tsdx/commit/10e54d522f30a20c22f98a7ba41a1ab3a1f23dae))
* add fknop as a contributor ([#549](https://github.com/bluelovers/tsdx/issues/549)) ([f4783d6](https://github.com/bluelovers/tsdx/commit/f4783d6ddfec703dbbd18d3eccc88ef43d33eb0b))
* add etienne-dldc as a contributor ([#548](https://github.com/bluelovers/tsdx/issues/548)) ([d4e12ee](https://github.com/bluelovers/tsdx/commit/d4e12ee1b0a06493cb24fc315031161709d4fd95))
* add agilgur5 as a contributor ([#520](https://github.com/bluelovers/tsdx/issues/520)) ([4f1e1ef](https://github.com/bluelovers/tsdx/commit/4f1e1efa7412fcd21ea7a294de7a0d02713e6895))
* add kyle-johnson as a contributor ([#519](https://github.com/bluelovers/tsdx/issues/519)) ([97480cc](https://github.com/bluelovers/tsdx/commit/97480cca53a4cde9fe49ace7101929d9fdc0f7ef))
* add tricoder42 as a contributor ([#518](https://github.com/bluelovers/tsdx/issues/518)) ([a929772](https://github.com/bluelovers/tsdx/commit/a9297729fae0fdeac6a138ed55e94011c5d88932))
* add selbekk as a contributor ([#485](https://github.com/bluelovers/tsdx/issues/485)) ([a31ee26](https://github.com/bluelovers/tsdx/commit/a31ee263201951cc6dbfdd3ec44a76495b102cc0))
* add sisp as a contributor ([#482](https://github.com/bluelovers/tsdx/issues/482)) ([1b9092b](https://github.com/bluelovers/tsdx/commit/1b9092b8000ef5a8b26de66b654fdeb131cb1bbd))
* add agilgur5 as a contributor ([#480](https://github.com/bluelovers/tsdx/issues/480)) ([b71431b](https://github.com/bluelovers/tsdx/commit/b71431ba32b61e1b1198abac965852ff644f9775))
* add SKalt as a contributor ([#454](https://github.com/bluelovers/tsdx/issues/454)) ([93c4be6](https://github.com/bluelovers/tsdx/commit/93c4be6760c091251b9c0469429643a89f576f39))
* add hedgerh as a contributor ([#449](https://github.com/bluelovers/tsdx/issues/449)) ([ba1d276](https://github.com/bluelovers/tsdx/commit/ba1d276a70569080d9924b2ced70ef319a9b3405))
* add arthurdenner as a contributor ([#453](https://github.com/bluelovers/tsdx/issues/453)) ([70dd8e5](https://github.com/bluelovers/tsdx/commit/70dd8e581eb9c93351dcfef13abcc05804bd693b))
* add Carl-Foster as a contributor ([#452](https://github.com/bluelovers/tsdx/issues/452)) ([d819596](https://github.com/bluelovers/tsdx/commit/d8195967cc934ff0f65653108fe47de3c9d9d2e6))
* add LoicMahieu as a contributor ([#451](https://github.com/bluelovers/tsdx/issues/451)) ([d9eb226](https://github.com/bluelovers/tsdx/commit/d9eb2267a5c19ef6c117454433e7970880146f76))
* add sebald as a contributor ([#450](https://github.com/bluelovers/tsdx/issues/450)) ([3932958](https://github.com/bluelovers/tsdx/commit/3932958fe04a23f58a8cab1a71ac242f302409ab))
* add karlhorky as a contributor ([#448](https://github.com/bluelovers/tsdx/issues/448)) ([4f2ba6f](https://github.com/bluelovers/tsdx/commit/4f2ba6f79832c613f4bc61591f8c5f62234c0f24))
* add jamesgeorge007 as a contributor ([#447](https://github.com/bluelovers/tsdx/issues/447)) ([317b673](https://github.com/bluelovers/tsdx/commit/317b673093b9ae68c6fc3dc02185ea8db8ff191d))
* add agilgur5 as a contributor ([#446](https://github.com/bluelovers/tsdx/issues/446)) ([77c28d0](https://github.com/bluelovers/tsdx/commit/77c28d06a6c39743ad7fcffcc6c2541dca98b7c1))
* add kylemh as a contributor ([#445](https://github.com/bluelovers/tsdx/issues/445)) ([7bb50a4](https://github.com/bluelovers/tsdx/commit/7bb50a4d87ac08b952adcd2db7135cd5f47d4ef1))
* add lpolito as a contributor ([#444](https://github.com/bluelovers/tsdx/issues/444)) ([651be2f](https://github.com/bluelovers/tsdx/commit/651be2fd6093989648ef2d4aaa487b9ca605deac))


### ♻️　Chores

* **package:** update @types/jest to version 25.1.0 ([#462](https://github.com/bluelovers/tsdx/issues/462)) ([95ff6da](https://github.com/bluelovers/tsdx/commit/95ff6da12c8f09f51c5aa080acf7d5af9aa8e4b3))


### 🔖　Miscellaneous

* v0.13.0 ([e84e8d6](https://github.com/bluelovers/tsdx/commit/e84e8d654c8462b8db65a3d395e2a4ba79bf1bd2))
* (ci/optim): add caching for yarn install (#625) ([18e3c05](https://github.com/bluelovers/tsdx/commit/18e3c05630fc6c2626b14fe802a644f2a49104e3)), closes [#625](https://github.com/bluelovers/tsdx/issues/625)
* Add publish npm script (#582) ([77e7c70](https://github.com/bluelovers/tsdx/commit/77e7c70f82a1b7ce37e1b90a22c6f892b8c628c3)), closes [#582](https://github.com/bluelovers/tsdx/issues/582)
* (clean): remove unused fixture test directories (#626) ([82e764f](https://github.com/bluelovers/tsdx/commit/82e764fbcaccc06dc77fd45f3c91f64d25bdeb10)), closes [#626](https://github.com/bluelovers/tsdx/issues/626)
* (ci): remove experimental --runInBand as tests pass now (#624) ([0f72117](https://github.com/bluelovers/tsdx/commit/0f721175635547381015c2c156140f8888d141d9)), closes [#624](https://github.com/bluelovers/tsdx/issues/624)
* (optim/ci): don't build a second time for lint or test (#623) ([6679c23](https://github.com/bluelovers/tsdx/commit/6679c237cdcbbf06e34f2fa68c4aeb12b900cae9)), closes [#623](https://github.com/bluelovers/tsdx/issues/623)
* Add 'src' to package.json files to improve source maps (#620) ([287dc44](https://github.com/bluelovers/tsdx/commit/287dc4427a69d5c753185ea7959f5c5070e3cf02)), closes [#620](https://github.com/bluelovers/tsdx/issues/620)
* (refactor): use outputFile instead of mkdirs + writeFile (#617) ([b21d7af](https://github.com/bluelovers/tsdx/commit/b21d7af1ae87f3f1f1324e7ad07671dde630fed0)), closes [#617](https://github.com/bluelovers/tsdx/issues/617)
* Bump acorn from 5.7.3 to 5.7.4 (#580) ([3462576](https://github.com/bluelovers/tsdx/commit/3462576ad9c059fb69f04949688380d2c72fbe0f)), closes [#580](https://github.com/bluelovers/tsdx/issues/580)
* Add JSX extension to @rollup/plugin-node-resolve options (#524) ([735f301](https://github.com/bluelovers/tsdx/commit/735f3010ae2b7e04193ec43589cab70390407355)), closes [#524](https://github.com/bluelovers/tsdx/issues/524)
* (test): ensure custom --tsconfig path is correctly read (#556) ([3530265](https://github.com/bluelovers/tsdx/commit/3530265e0f2515ae81cd55f53a833a42d9dce3fa)), closes [#556](https://github.com/bluelovers/tsdx/issues/556)
* (fix): correctly read tsconfig esModuleInterop (#555) ([c12f92c](https://github.com/bluelovers/tsdx/commit/c12f92c7e8358dadf4c75239373ed4a37b976c64)), closes [#555](https://github.com/bluelovers/tsdx/issues/555)
* (fix): parse tsconfig extends, trailing commas, and comments (#489) ([ad33c01](https://github.com/bluelovers/tsdx/commit/ad33c0106a737f6f5d21a7bd7c710574c76e4b68)), closes [#489](https://github.com/bluelovers/tsdx/issues/489)
* (deps): remove unused cross-env, cross-spawn, chokidar-cli (#553) ([ab73e25](https://github.com/bluelovers/tsdx/commit/ab73e25f67554c6ab605d823f8ff9c503457321b)), closes [#553](https://github.com/bluelovers/tsdx/issues/553)
* (types): improve typings for Jest config ([9fef652](https://github.com/bluelovers/tsdx/commit/9fef652267564d136c4dd7e4acdd3cae6596792d))
* (fix): if custom jest config path, use its dir as rootDir ([f19fa61](https://github.com/bluelovers/tsdx/commit/f19fa6164ec05bb6010a8265156411f1e92fb133))
* (test): dogfood tsdx test for internal testing ([fec415e](https://github.com/bluelovers/tsdx/commit/fec415ed24bd1d507a8e9681d87c85b805a97af6))
* (feat): support custom jest config paths via --config ([16459df](https://github.com/bluelovers/tsdx/commit/16459df18472a781a9af3dd17d3b7ffba7f6af11))
* (fix/types): fix internal & external declaration errors (#542) ([d164dd2](https://github.com/bluelovers/tsdx/commit/d164dd2d2006eb234848aa395e203a30be88663f)), closes [#542](https://github.com/bluelovers/tsdx/issues/542)
* (deps/fix/types): upgrade rollup & fix event type issues (#544) ([edd8045](https://github.com/bluelovers/tsdx/commit/edd8045cca3ea0cd156e5b0c6e0d517a04e7a18f)), closes [#544](https://github.com/bluelovers/tsdx/issues/544)
* (feat): use tsconfig declarationDir is set (#468) ([b23f158](https://github.com/bluelovers/tsdx/commit/b23f1584ef6a7f65348a9baec0941e4bb9525107)), closes [#468](https://github.com/bluelovers/tsdx/issues/468)
* (fix): watch examples should only show watch command (#537) ([e2a91ad](https://github.com/bluelovers/tsdx/commit/e2a91ad2f47b84ffecbc992797d826e7daadd2e4)), closes [#537](https://github.com/bluelovers/tsdx/issues/537)
* (fix/docs): `test` script doesn't run Jest in interactive mode (#536) ([a2e4b78](https://github.com/bluelovers/tsdx/commit/a2e4b782cd71b0f7692768329b27fd189591348f)), closes [#536](https://github.com/bluelovers/tsdx/issues/536)
* (refactor): replace rimraf, mkdirp, util.promisify with fs-extra funcs (#501) ([3a6d42f](https://github.com/bluelovers/tsdx/commit/3a6d42fb767150233c651056aabda9dd91bd048d)), closes [#501](https://github.com/bluelovers/tsdx/issues/501)
* Update husky to the latest version 🚀 (#507) ([6a0a2c5](https://github.com/bluelovers/tsdx/commit/6a0a2c5fe2ca4ff42cdbaa8fd6f5ee71c9e59861)), closes [#507](https://github.com/bluelovers/tsdx/issues/507)
* anchor regexps for jest transforms (#513) ([1b1b9f8](https://github.com/bluelovers/tsdx/commit/1b1b9f82f21c997f4f170a1b5f36772ee648e871)), closes [#513](https://github.com/bluelovers/tsdx/issues/513)
* (fix): upgrade rpts2 / object-hash to support async rollup plugins (#506) ([b17a0be](https://github.com/bluelovers/tsdx/commit/b17a0bede366b5266a629decbc31cfb410c0eace)), closes [#506](https://github.com/bluelovers/tsdx/issues/506)
* (fix): set rootDir to './src', not './'. deprecate moveTypes (#504) ([68f26c9](https://github.com/bluelovers/tsdx/commit/68f26c90d81aa65ff46098b59d6f5ae9cf591cbd)), closes [#504](https://github.com/bluelovers/tsdx/issues/504)
* (fix): jest config parsing shouldn't silently fail on error (#499) ([a97a5af](https://github.com/bluelovers/tsdx/commit/a97a5af1cc6746ce95a87730269f37d57951298c)), closes [#499](https://github.com/bluelovers/tsdx/issues/499)
* (test): always run build before running tests (#493) ([df22fe3](https://github.com/bluelovers/tsdx/commit/df22fe3f9e30cae31a32b286a43a330e5221d073)), closes [#493](https://github.com/bluelovers/tsdx/issues/493)
* (types): add @types/sade, fix transpileOnly default (#476) ([b3632fe](https://github.com/bluelovers/tsdx/commit/b3632febcfa3a5e011a8bd03cf07a914270502b9)), closes [#476](https://github.com/bluelovers/tsdx/issues/476)
* (feat): support JS & JSX files in tsdx test (#486) ([424fc25](https://github.com/bluelovers/tsdx/commit/424fc2503b967f66bc43b423020fee3d01bcee03)), closes [#486](https://github.com/bluelovers/tsdx/issues/486)
* (feat): support JS & JSX files in tsdx lint (#487) ([655bb53](https://github.com/bluelovers/tsdx/commit/655bb531b5e81711b2079666b142c6c1599ddf52)), closes [#487](https://github.com/bluelovers/tsdx/issues/487)
* Ensure co-located test files don't have definitions generated (#472) ([a56894f](https://github.com/bluelovers/tsdx/commit/a56894f1d15923cf39749420c224ca5a22caf0d9)), closes [#472](https://github.com/bluelovers/tsdx/issues/472)
* Update cross-env to the latest version 🚀 (#459) ([4f6de10](https://github.com/bluelovers/tsdx/commit/4f6de1083393057903a1837fb6658f8058ee832f)), closes [#459](https://github.com/bluelovers/tsdx/issues/459)
* (fix): check for JSX extension for entry files (#474) ([67a07bd](https://github.com/bluelovers/tsdx/commit/67a07bda11ae2733a03c788a8087ec9945d6df5f)), closes [#474](https://github.com/bluelovers/tsdx/issues/474)
* Update @rollup/plugin-node-resolve to the latest version 🚀 (#477) ([1a7d816](https://github.com/bluelovers/tsdx/commit/1a7d8167dd8536d6db558ae2cf21b95bcb049f38)), closes [#477](https://github.com/bluelovers/tsdx/issues/477)
* (types): enforce stricter typings (#475) ([4e5e48a](https://github.com/bluelovers/tsdx/commit/4e5e48ade131ce3e158df0c9c43fca5d177a1d50)), closes [#475](https://github.com/bluelovers/tsdx/issues/475)
* (fix): ensure Babel presets are merged (#473) ([40ba936](https://github.com/bluelovers/tsdx/commit/40ba9369aeda7cbaf97313be814159208e7f66d6)), closes [#473](https://github.com/bluelovers/tsdx/issues/473)
* (docs/fix): remove outdated language about custom Babel configs (#467) ([1269115](https://github.com/bluelovers/tsdx/commit/1269115b54dcb0d4e03a7047dea5624e1d2c294b)), closes [#467](https://github.com/bluelovers/tsdx/issues/467)
* (remove): redundant/confusing tsconfig target in templates (#466) ([670cc56](https://github.com/bluelovers/tsdx/commit/670cc566c76c31a28f75e3a1994b81fa51e47101)), closes [#466](https://github.com/bluelovers/tsdx/issues/466)
* Update @types/semver to the latest version 🚀 (#463) ([23c8826](https://github.com/bluelovers/tsdx/commit/23c88264f3eca4d9d919a47aa22c877067a75c92)), closes [#463](https://github.com/bluelovers/tsdx/issues/463)
* Add GH Action configs for each template (#457) ([21893b8](https://github.com/bluelovers/tsdx/commit/21893b8e498985879bb6665dba279cf4853aabec)), closes [#457](https://github.com/bluelovers/tsdx/issues/457)
* (fix) Enforce Node version for tsdx create, update documentation to express requirement. (#433) ([9f183e7](https://github.com/bluelovers/tsdx/commit/9f183e7ec1862208de5be7172a6522b3a454a942)), closes [#433](https://github.com/bluelovers/tsdx/issues/433)
* Integrate new Storybook config (#435) ([1d8f123](https://github.com/bluelovers/tsdx/commit/1d8f12311f73548b5bec58d3d44873a91c6f389c)), closes [#435](https://github.com/bluelovers/tsdx/issues/435)



## 0.12.3 "🔖　Miscellaneous" (2020-01-13)


### 🔖　Miscellaneous

* v0.12.3 ([ce3ff8e](https://github.com/bluelovers/tsdx/commit/ce3ff8e23b77515ca09d32cb01273531acebf9ab))
* Run tests in series with --runInBand (#429) ([367a7a5](https://github.com/bluelovers/tsdx/commit/367a7a565a70f43ea71be9a3e5c9797b74aa2129)), closes [#429](https://github.com/bluelovers/tsdx/issues/429)
* Deprecate Node 8 support (#426) ([bd35f65](https://github.com/bluelovers/tsdx/commit/bd35f6541774262fe13b9da2be7b03085f0e7439)), closes [#426](https://github.com/bluelovers/tsdx/issues/426)
* Revert "default jest watch unless in CI" PR #366 (#421) ([95ac3f4](https://github.com/bluelovers/tsdx/commit/95ac3f4793363f05331884dc15c8d131712b4e92)), closes [#366](https://github.com/bluelovers/tsdx/issues/366) [#421](https://github.com/bluelovers/tsdx/issues/421)
* Drop Node 8 from test matrix ([f1cf8b1](https://github.com/bluelovers/tsdx/commit/f1cf8b1459f0096134f0f88ba28aa26013bd837b))



## 0.12.2 "🔖　Miscellaneous" (2020-01-13)


### 🔖　Miscellaneous

* v0.12.2 ([96fb7b6](https://github.com/bluelovers/tsdx/commit/96fb7b6a00f2ad9ec6aa159a98f5c898556774ae))
* (docs): add contributing guidelines (#417) ([e5747fd](https://github.com/bluelovers/tsdx/commit/e5747fd74dae58c1f74e2d923555b37c5a6f7407)), closes [#417](https://github.com/bluelovers/tsdx/issues/417)
* Fix onFailure example (#416) ([9e8ab92](https://github.com/bluelovers/tsdx/commit/9e8ab92ede068067a0da321dfaaf54c0b54b76c2)), closes [#416](https://github.com/bluelovers/tsdx/issues/416)
* (fix): revert #130's breaking change of tsconfig options (#415) ([00f80ac](https://github.com/bluelovers/tsdx/commit/00f80ac2fe59c40a3953ed06816a36395771bfd0)), closes [#130](https://github.com/bluelovers/tsdx/issues/130) [#415](https://github.com/bluelovers/tsdx/issues/415) [#413](https://github.com/bluelovers/tsdx/issues/413) [#130](https://github.com/bluelovers/tsdx/issues/130)
* (refactor): replace ensureDistFolder with fs.outputFile (#406) ([ea124bc](https://github.com/bluelovers/tsdx/commit/ea124bcf30e60cd20f67ab0a5bbac61717a0b321)), closes [#406](https://github.com/bluelovers/tsdx/issues/406)
* upgraded rollup-plugin-'s to @rollup/plugin-'s. (#411) ([cfc1e76](https://github.com/bluelovers/tsdx/commit/cfc1e761e0fefb53ee88ac648bf9355ce0787b4e)), closes [#411](https://github.com/bluelovers/tsdx/issues/411)
* (docs): add warning to tsdx.config.js usage (#400) ([35fa947](https://github.com/bluelovers/tsdx/commit/35fa947e49a49a21627653a1f76c6a1e22d9e0ab)), closes [#400](https://github.com/bluelovers/tsdx/issues/400)
* (types/refactor): be more specific than 'any' in build code (#401) ([158ee9a](https://github.com/bluelovers/tsdx/commit/158ee9a69c824b71b62cf987fe943a167f47f936)), closes [#401](https://github.com/bluelovers/tsdx/issues/401)
* (refactor): use path constants instead of custom resolveApp (#402) ([a38041f](https://github.com/bluelovers/tsdx/commit/a38041f995df468aa82c3cc72632cb67eec40bdb)), closes [#402](https://github.com/bluelovers/tsdx/issues/402)
* (docs): run doctoc on pre-commit (#399) ([f338613](https://github.com/bluelovers/tsdx/commit/f3386135e9aa16bd97260bce68feb67b6a39a04c)), closes [#399](https://github.com/bluelovers/tsdx/issues/399)



## 0.12.1 "🔖　Miscellaneous" (2019-12-29)


### ✨　Features

* Add success/failure hooks to watch ([#130](https://github.com/bluelovers/tsdx/issues/130)) ([ab54278](https://github.com/bluelovers/tsdx/commit/ab542781eb6c544d08482761efd31879a5e0f6db))
* Add transpileOnly flag to watch and build command ([#307](https://github.com/bluelovers/tsdx/issues/307)) ([ee4b307](https://github.com/bluelovers/tsdx/commit/ee4b3077729d5bbc6b03d7dca0b0c409b62b61bf)), closes [jaredpalmer/tsdx#243](https://github.com/jaredpalmer/tsdx/issues/243)


### 🔖　Miscellaneous

* v0.12.1 ([97fd059](https://github.com/bluelovers/tsdx/commit/97fd059de1fb6a22b9597bfba496762e72b1d6b3))
* (refactor): invert if in run function (#404) ([e1370de](https://github.com/bluelovers/tsdx/commit/e1370de15fb995cb25a685dfaba1d577e102605d)), closes [#404](https://github.com/bluelovers/tsdx/issues/404)
* (optim/test): use node testEnvironment (#405) ([ec0f285](https://github.com/bluelovers/tsdx/commit/ec0f28585641b001557dbfdd4d2145ba3b20a7a2)), closes [#405](https://github.com/bluelovers/tsdx/issues/405)
* (clean): remove --env=jsdom as JSDOM is Jest's default (#396) ([7c79b74](https://github.com/bluelovers/tsdx/commit/7c79b746c83c49fb04778735a8b90746de7124d6)), closes [#396](https://github.com/bluelovers/tsdx/issues/396)
* (format): alphabetize package.json deps (#398) ([27ba1dd](https://github.com/bluelovers/tsdx/commit/27ba1dd7c473e2c9f24f65807c29758579ac0a8f)), closes [#398](https://github.com/bluelovers/tsdx/issues/398)
* (docs/fix): fix ToC changes / bugs introduced in #307 (#397) ([387f3c2](https://github.com/bluelovers/tsdx/commit/387f3c286c90b49eefef451bb49233b0790b2733)), closes [#307](https://github.com/bluelovers/tsdx/issues/307) [#397](https://github.com/bluelovers/tsdx/issues/397)
* (docs): improve test watch mode docs (#395) ([531010e](https://github.com/bluelovers/tsdx/commit/531010e38fba9e948a0b8638c031266a925a4df0)), closes [#395](https://github.com/bluelovers/tsdx/issues/395)
* Update @types/node to the latest version 🚀 (#391) ([be3c410](https://github.com/bluelovers/tsdx/commit/be3c410fcfaa0e60c993e224c0f2f36eaf253fb3)), closes [#391](https://github.com/bluelovers/tsdx/issues/391)
* [docs] howto turn off watch mode (#385) ([efb3539](https://github.com/bluelovers/tsdx/commit/efb3539cbfbfb5ace5b5c197bc91029786a2beb9)), closes [#385](https://github.com/bluelovers/tsdx/issues/385) [/github.com/jaredpalmer/tsdx/issues/319#issuecomment-566659469](https://github.com//github.com/jaredpalmer/tsdx/issues/319/issues/issuecomment-566659469)
* (types/fix): explicit Rollup typing, fix treeshake location (#371) ([2a5e5a5](https://github.com/bluelovers/tsdx/commit/2a5e5a5595ba85c68af9f9fc12370f90ec224d5c)), closes [#371](https://github.com/bluelovers/tsdx/issues/371)



# 0.12.0 "🔖　Miscellaneous" (2019-12-19)


### 🐛　Bug Fixes

* minor typo ([aa8ab42](https://github.com/bluelovers/tsdx/commit/aa8ab42f61d386c48282d0e1b61a00db1af00acb))
* **eslint:** do not output warning about react on non-react projects ([830e413](https://github.com/bluelovers/tsdx/commit/830e4136e465d5a728ed6a402068fae9400482a2))
* **lint:** Only default to src test if they exist ([#344](https://github.com/bluelovers/tsdx/issues/344)) ([3261dea](https://github.com/bluelovers/tsdx/commit/3261dea4501d1996a2f86887e64f7e6a84920e1e))
* **lint:** do not output warning about react on non-react projec… ([#308](https://github.com/bluelovers/tsdx/issues/308)) ([6252b70](https://github.com/bluelovers/tsdx/commit/6252b705eb0fa29ac89a81d47ea676c9d5cda791))
* **package:** update rollup-plugin-typescript2 to version 0.25.2 ([62f0241](https://github.com/bluelovers/tsdx/commit/62f0241461d520e06919d92bd6a49e71ee3c2bb3))


### ✨　Features

* **utils:** add util that gets the React version of a project, if exists ([cf6718c](https://github.com/bluelovers/tsdx/commit/cf6718c0f6550522720bc3e92085aabed8e79695))


### ♻️　Chores

* **lint:** use `detect` setting for eslint-plugin-react in react projects ([b6c3153](https://github.com/bluelovers/tsdx/commit/b6c3153ae0ddbf578d3a079010f0f6d47d636591))
* **package:** update lockfile yarn.lock ([ed6f490](https://github.com/bluelovers/tsdx/commit/ed6f490850a8888e9b113532a40c5e976923eaec))


### 🔖　Miscellaneous

* v0.12.0 ([fd1aa64](https://github.com/bluelovers/tsdx/commit/fd1aa64226cbace6b0929e748c95c0cbdeece338))
* (deps/lint): upgrade @typescript-eslint to support ?. and ?? (#377) ([843c676](https://github.com/bluelovers/tsdx/commit/843c6766eab10ac416f9ee38ef2e7b63e9415d83)), closes [#377](https://github.com/bluelovers/tsdx/issues/377)
* (ci): add a lint job so PRs will require passing lint (#378) ([930feb9](https://github.com/bluelovers/tsdx/commit/930feb9bfebf713221fc645826d0aa4357456697)), closes [#378](https://github.com/bluelovers/tsdx/issues/378)
* (clean): remove .rts_cache_* from storybook gitignore (#375) ([c5df5ac](https://github.com/bluelovers/tsdx/commit/c5df5acb306604e12c3cf6d54df68671427a52e1)), closes [#375](https://github.com/bluelovers/tsdx/issues/375)
* Add optional chaining and nullish coalescing operators support (#370) ([a736c77](https://github.com/bluelovers/tsdx/commit/a736c779ebbfa6b7dbb06b9768784af6ee06a5cf)), closes [#370](https://github.com/bluelovers/tsdx/issues/370) [#369](https://github.com/bluelovers/tsdx/issues/369)
* Added Storybook template (#318) ([c487377](https://github.com/bluelovers/tsdx/commit/c487377b470777c8fe67e62ddb54bca23ebc9608)), closes [#318](https://github.com/bluelovers/tsdx/issues/318)
* (fix/ci): GitHub Actions should run on PRs as well ([5da9f65](https://github.com/bluelovers/tsdx/commit/5da9f653be5513ad078401bb34d36b4bf086f752))
* (fix/format): formatting of #366 didn't pass lint ([f3399e0](https://github.com/bluelovers/tsdx/commit/f3399e04d8005fc555ab350b0b210289d9bfe849)), closes [#366](https://github.com/bluelovers/tsdx/issues/366)
* Add prepare script to generated project (#334) ([ef93d1d](https://github.com/bluelovers/tsdx/commit/ef93d1da6fba6f9d43e74a225204fbb671d4ff36)), closes [#334](https://github.com/bluelovers/tsdx/issues/334)
* default jest to watch mode when not in CI (#366) ([5ee9dfc](https://github.com/bluelovers/tsdx/commit/5ee9dfc88282c79252e1aad0a34b4c671bdb8cb5)), closes [#366](https://github.com/bluelovers/tsdx/issues/366)
* (fix): respect tsconfig esModuleInterop flag (#327) ([e8be03c](https://github.com/bluelovers/tsdx/commit/e8be03c3cdc2f683b098cd13c70eca64abc187a5)), closes [#327](https://github.com/bluelovers/tsdx/issues/327)
* update rollup deps and plugins ([eb35feb](https://github.com/bluelovers/tsdx/commit/eb35febf6910b711519384a66e2309e8e7f5ea6a))
* update to ts 3.7 ([5e84911](https://github.com/bluelovers/tsdx/commit/5e84911e20ab8065aabcc12a62a79e923b81acb5))
* Remove unnecessary yarn install command in GH action ([3148138](https://github.com/bluelovers/tsdx/commit/3148138693ce0de78b7747d7bea14df337cef56d))
* Replaced some sync methods for their async version (#291) ([c5f65bc](https://github.com/bluelovers/tsdx/commit/c5f65bcdee60377886d721bc642cdb22c9f73db0)), closes [#291](https://github.com/bluelovers/tsdx/issues/291)
* update README.md ([dfdd364](https://github.com/bluelovers/tsdx/commit/dfdd3640da682c8fe649b9f9a83b54c50885e5bd))
* update README.md ([085916c](https://github.com/bluelovers/tsdx/commit/085916c1429ac9b2b5a11129d7f7bf6582ddf2a0))
* Use node_modules/.cache/... as cacheRoot (#329) ([55c0d47](https://github.com/bluelovers/tsdx/commit/55c0d47c0bbee16bb780e8aa9441ca426ba127c7)), closes [#329](https://github.com/bluelovers/tsdx/issues/329)
* Fix error when providing babel/preset-env without options (#350) ([a1a0dcb](https://github.com/bluelovers/tsdx/commit/a1a0dcbe582754eeade4eca5515a70ec148bfb44)), closes [#350](https://github.com/bluelovers/tsdx/issues/350)
* Replaced some sync methods for their async version ([4deb7e2](https://github.com/bluelovers/tsdx/commit/4deb7e2ffa89df102dba56f093d5ea0770f474d1))
* Tweak docs ([f1a2643](https://github.com/bluelovers/tsdx/commit/f1a2643e5b5c729f8d58dcea4f55ec530333f228))
* Merge branch 'master' into greenkeeper/execa-3.2.0 ([c9f04c3](https://github.com/bluelovers/tsdx/commit/c9f04c379a55944312f3bd7123192960b86bf52a))
* Merge pull request #195 from sadsa/patch-1 ([acd7e54](https://github.com/bluelovers/tsdx/commit/acd7e543856f0985aa9446ef4764397add4ea9c9)), closes [#195](https://github.com/bluelovers/tsdx/issues/195)
* Update eslint-plugin-react-hooks to the latest version 🚀 (#281) ([72154fa](https://github.com/bluelovers/tsdx/commit/72154fae5812981bc74a7f560bd52e34580122d3)), closes [#281](https://github.com/bluelovers/tsdx/issues/281)



# 0.11.0 "🔖　Miscellaneous" (2019-10-29)


### 🐛　Bug Fixes

* rollback typescript plugin to avoid babel config conflicts ([#287](https://github.com/bluelovers/tsdx/issues/287)) ([3989277](https://github.com/bluelovers/tsdx/commit/3989277a6a4bf9894c5dc19a5b6fcd35b772a177))
* **package:** update eslint-plugin-react-hooks to version 2.2.0 ([28f16c2](https://github.com/bluelovers/tsdx/commit/28f16c210cfc2313934d762401d4c6f8a9d69f71))
* **package:** update execa to version 3.2.0 ([d6b5ef3](https://github.com/bluelovers/tsdx/commit/d6b5ef31dc953a58d385a5994e988a517179eef1))


### 📚　Documentation

* clarify effect of propertyReadSideEffects ([#280](https://github.com/bluelovers/tsdx/issues/280)) ([5becff1](https://github.com/bluelovers/tsdx/commit/5becff1a66ef73d6c68a2f278d0a79fc6322b497))


### ♻️　Chores

* **package:** update lockfile yarn.lock ([1186b7d](https://github.com/bluelovers/tsdx/commit/1186b7ded0fb05455a8f9bf1b54b3876c3fa9b71))
* **package:** update lockfile yarn.lock ([1cd2fb3](https://github.com/bluelovers/tsdx/commit/1cd2fb303cf3ecd474cce0048c604a2e872d92ab))


### 🔖　Miscellaneous

* v0.11.0 ([ff6ec5f](https://github.com/bluelovers/tsdx/commit/ff6ec5fe868b7223e2384d4b7cee61fcdc4e1d62))
* Update to @types/react 16.9.11 (#288) ([870d05a](https://github.com/bluelovers/tsdx/commit/870d05a9f37b9acc8fc0aa528ed1658b40b9613b)), closes [#288](https://github.com/bluelovers/tsdx/issues/288)
* Remove confusing comment (#286) ([3352220](https://github.com/bluelovers/tsdx/commit/3352220ddf9f0c46cd89cf3ab38d375ff1d9ece5)), closes [#286](https://github.com/bluelovers/tsdx/issues/286)
* --noClean option for watch (#282) ([9c10c70](https://github.com/bluelovers/tsdx/commit/9c10c70f7663f49e07aec92af2742dcc9f42a553)), closes [#282](https://github.com/bluelovers/tsdx/issues/282)
* Added documentation ([e9b6bbf](https://github.com/bluelovers/tsdx/commit/e9b6bbf7f0124e050c4131c6f03c507cc333c2a0))
* Added support for eslint report: new flag --report-file ([ef08ab0](https://github.com/bluelovers/tsdx/commit/ef08ab036e4cc28eea2642dd6fb028e711d26158))
* Add node version to bug template ([e03c051](https://github.com/bluelovers/tsdx/commit/e03c051eb605a25730db6461cef1ce504a2bb3a7))



## 0.10.5 "🔖　Miscellaneous" (2019-10-16)


### 🔖　Miscellaneous

* v0.10.5 ([76d7eb3](https://github.com/bluelovers/tsdx/commit/76d7eb33e946c6dd3ebb656eabc874e392ecf012))
* bump version ([d3089f2](https://github.com/bluelovers/tsdx/commit/d3089f2a1e60e635d6888baa33b0c326798b5c21))
* Fix #258. Move typescript into deps ([d00bdea](https://github.com/bluelovers/tsdx/commit/d00bdead1eb94f5e51fb2f8b81271ab9851f6bd8)), closes [#258](https://github.com/bluelovers/tsdx/issues/258)



## 0.10.3 "🔖　Miscellaneous" (2019-10-16)


### 🔖　Miscellaneous

* v0.10.3 ([b85686d](https://github.com/bluelovers/tsdx/commit/b85686d584ae8c2a00440068138b429ba8eb817e))
* Fix #263. Move shelljs to deps ([7030097](https://github.com/bluelovers/tsdx/commit/70300976c002c2ef10c025e72f8cabadf7954900)), closes [#263](https://github.com/bluelovers/tsdx/issues/263)



## 0.10.2 "🔖　Miscellaneous" (2019-10-16)


### ✨　Features

* MIT License by default ([#244](https://github.com/bluelovers/tsdx/issues/244)) ([0f965a6](https://github.com/bluelovers/tsdx/commit/0f965a664e24cc523e03357fb4eebee3de1252ab))


### 🔖　Miscellaneous

* v0.10.2 ([2accbaf](https://github.com/bluelovers/tsdx/commit/2accbaff2390294531eb3ffa8d5d0347d066a94f))



## 0.10.1 "🔖　Miscellaneous" (2019-10-16)


### 🔖　Miscellaneous

* v0.10.1 ([458cedd](https://github.com/bluelovers/tsdx/commit/458cedd4f48d9d58a33cc952040d92bced8440ef))
* Lazily initialize progress estimator cache (#262) ([7d8c0cf](https://github.com/bluelovers/tsdx/commit/7d8c0cfb5facbb668799dacee3f5b3a42e8d21bb)), closes [#262](https://github.com/bluelovers/tsdx/issues/262)
* Fix logger integration (#256) ([fcfc3ac](https://github.com/bluelovers/tsdx/commit/fcfc3ac1322096f2462671f198151570bf2b5b9d)), closes [#256](https://github.com/bluelovers/tsdx/issues/256)
* Remove TS as peer dep (#261) ([a59d62a](https://github.com/bluelovers/tsdx/commit/a59d62aabf3fbad84ebbeff56a979c9bdf235742)), closes [#261](https://github.com/bluelovers/tsdx/issues/261)
* Add back support for node 8 (#250) ([eb0383b](https://github.com/bluelovers/tsdx/commit/eb0383b857c3cb7a0e183b1378f9426e2e023c0a)), closes [#250](https://github.com/bluelovers/tsdx/issues/250)
* Update execa to the latest version 🚀 (#257) ([a15630a](https://github.com/bluelovers/tsdx/commit/a15630ae21ec8b66458ecbcd75ced7632637812e)), closes [#257](https://github.com/bluelovers/tsdx/issues/257)
* Use dist path config (#251) ([e44cbde](https://github.com/bluelovers/tsdx/commit/e44cbde2876acdd0bb1a0efd17c21f028d5d2bec)), closes [#251](https://github.com/bluelovers/tsdx/issues/251)
* Revert formatter changes ([ef91a9b](https://github.com/bluelovers/tsdx/commit/ef91a9b883044546574f642ee1947036521a78de))
* Fix cache folder location ([cffc994](https://github.com/bluelovers/tsdx/commit/cffc994765c9eaef0ea063e77297e64a0d24055f))
* Fix greenkeeper going cray (#247) ([a8640ca](https://github.com/bluelovers/tsdx/commit/a8640ca86979270d8bf7aa05c2d4f30a0d75d723)), closes [#247](https://github.com/bluelovers/tsdx/issues/247)
* Update dependencies to enable Greenkeeper 🌴 (#246) ([8e82552](https://github.com/bluelovers/tsdx/commit/8e825520623dc31455a075cac7776c0863f92200)), closes [#246](https://github.com/bluelovers/tsdx/issues/246)



# 0.10.0 "🔖　Miscellaneous" (2019-10-15)


### 🐛　Bug Fixes

* failing builds ([90ecbfc](https://github.com/bluelovers/tsdx/commit/90ecbfc3b9719935a432d98ee9f93a9b8abe0242)), closes [/github.com/wessberg/rollup-plugin-ts/blob/9079d7a4705078e0709a6f5b9b5147081cce7baf/package.json#L108-L110](https://github.com//github.com/wessberg/rollup-plugin-ts/blob/9079d7a4705078e0709a6f5b9b5147081cce7baf/package.json/issues/L108-L110)
* **dependencies:** Use yarn.lock instead of pnpm-lock.yaml ([#220](https://github.com/bluelovers/tsdx/issues/220)) ([5a6f033](https://github.com/bluelovers/tsdx/commit/5a6f0337bcdc5f0a912ca30be9d936a61d0b8482))
* **testing:** add support for jest.config.js ([#229](https://github.com/bluelovers/tsdx/issues/229)) ([22c2416](https://github.com/bluelovers/tsdx/commit/22c2416b777f68f0d8c213da74b397fc29cd808e))


### ✨　Features

* clean dist dir on build ([#240](https://github.com/bluelovers/tsdx/issues/240)) ([b86f715](https://github.com/bluelovers/tsdx/commit/b86f715a76b87856436a6458506f9df7d51849ac))


### 📚　Documentation

* add skvale as a contributor ([#237](https://github.com/bluelovers/tsdx/issues/237)) ([dbc3d70](https://github.com/bluelovers/tsdx/commit/dbc3d70447e8d7fcb484ef845998eb3c6fa62b27))
* add JasonEtco as a contributor ([#236](https://github.com/bluelovers/tsdx/issues/236)) ([543c8d0](https://github.com/bluelovers/tsdx/commit/543c8d05b9c47eac1da214a14ac87706f332297a))
* add sw-yx as a contributor ([#232](https://github.com/bluelovers/tsdx/issues/232)) ([93bb77a](https://github.com/bluelovers/tsdx/commit/93bb77a467e440870473d0ee82ef6e5cef9f97c8))
* add jaredpalmer as a contributor ([#231](https://github.com/bluelovers/tsdx/issues/231)) ([77eda51](https://github.com/bluelovers/tsdx/commit/77eda516447ee247602b0af37491a20c43e62fd5))


### 🔖　Miscellaneous

* v0.10.0 ([818994d](https://github.com/bluelovers/tsdx/commit/818994d79bada810ffddb6f1a265d7d41009562d))
* Support Async/Await in Rollup Plugins (#208) ([bfc0590](https://github.com/bluelovers/tsdx/commit/bfc0590e0fbce68fc2594c4c2be12400272eebab)), closes [#208](https://github.com/bluelovers/tsdx/issues/208)
* Add system to list of supported formats (#228) ([a99f216](https://github.com/bluelovers/tsdx/commit/a99f2165a1ce52c5a64acceab7a50803b51182f7)), closes [#228](https://github.com/bluelovers/tsdx/issues/228)
* Add "test" to include key in template tsconfigs (#226) ([157bcee](https://github.com/bluelovers/tsdx/commit/157bceefaae9cd36549a6b9f4562fe502ec2186b)), closes [#226](https://github.com/bluelovers/tsdx/issues/226)
* Add missing dependencies required by eslint-config-react-app (#218) ([29b901b](https://github.com/bluelovers/tsdx/commit/29b901bf6ba2767aa19cd6d1dbae08265fa9fba2)), closes [#218](https://github.com/bluelovers/tsdx/issues/218)



## 0.9.3 "🔖　Miscellaneous" (2019-09-30)


### ✨　Features

* **lint:** Use src test as default input files if none are specified ([3d202cf](https://github.com/bluelovers/tsdx/commit/3d202cf7849cb9a17864598b6ffbfdbf1b42cc1e))


### 🔖　Miscellaneous

* v0.9.3 ([aa08a82](https://github.com/bluelovers/tsdx/commit/aa08a8268ed8af08f9421d1797d1c5d6c4e2018d))
* remove async; fix test (#212) ([afb0281](https://github.com/bluelovers/tsdx/commit/afb0281b828fa8782c5ccb291bd9b1d082541be8)), closes [#212](https://github.com/bluelovers/tsdx/issues/212)
* Update README.md ([0111130](https://github.com/bluelovers/tsdx/commit/01111306e9b8a7cc6e91546611f98e92cd22b78a))
* [Deploy Playground] Fix Netlify build command ([26ee608](https://github.com/bluelovers/tsdx/commit/26ee608e6c89c8f0e5c857f427996da51a0b2337))



## 0.9.2 "🔖　Miscellaneous" (2019-09-09)


### 🚧　Work in Progress

* Website ([#180](https://github.com/bluelovers/tsdx/issues/180)) ([3445aaf](https://github.com/bluelovers/tsdx/commit/3445aafcf12f35e94f444a8259e93f0b4ffbf09e))


### 🔖　Miscellaneous

* v0.9.2 ([0b8d260](https://github.com/bluelovers/tsdx/commit/0b8d260b2abf5d1696ad6162915e5bbaa6b33014))
* Remove --runInBand flag ([9082695](https://github.com/bluelovers/tsdx/commit/90826953a29440b8c05120174dce1bf09a4dc79f))
* Fix race condition btwn build and lint tests ([6e77e91](https://github.com/bluelovers/tsdx/commit/6e77e914813d8c8c8fe6f774763bed5c257be016))
* Upgrade typescript to 3.6.2 (#205) ([c1197d7](https://github.com/bluelovers/tsdx/commit/c1197d7b00ff6716d1f4a8aff4fe825e6544de41)), closes [#205](https://github.com/bluelovers/tsdx/issues/205)
* Run tests against Node/OS version matrix (#203) ([6a8a618](https://github.com/bluelovers/tsdx/commit/6a8a618d4117acef7daf64a2c62c75cba6fc9c05)), closes [#203](https://github.com/bluelovers/tsdx/issues/203)
* Bump mixin-deep from 1.3.1 to 1.3.2 (#202) ([e47b7e8](https://github.com/bluelovers/tsdx/commit/e47b7e8295504971e1d9bfda60e4a548e58ed15d)), closes [#202](https://github.com/bluelovers/tsdx/issues/202)
* Attempt to fix lint test (#204) ([69f3787](https://github.com/bluelovers/tsdx/commit/69f378753412e217af1482484ec39ca63c1fa0a2)), closes [#204](https://github.com/bluelovers/tsdx/issues/204)
* Fix lint command by allowing use --write-file flag (#199) ([d3e58ef](https://github.com/bluelovers/tsdx/commit/d3e58ef224aea98ed816a8d027035aa5ba27f4d2)), closes [#199](https://github.com/bluelovers/tsdx/issues/199)
* Pass tests in cases where no tests exist ([61a3177](https://github.com/bluelovers/tsdx/commit/61a31777f13b59e923694bac3c817b72f4643441))
* Update readme to reference eslint instead of tslint. (#193) ([e942edb](https://github.com/bluelovers/tsdx/commit/e942edbf9b74db611db9d4b095c5a742fdd97c99)), closes [#193](https://github.com/bluelovers/tsdx/issues/193)



## 0.9.1 "🔖　Miscellaneous" (2019-09-03)


### 🔖　Miscellaneous

* v0.9.1 ([5869141](https://github.com/bluelovers/tsdx/commit/5869141ce93229fa945365bcdfcd414a344b4e60))
* Don't replace imports in cjs build (#192) ([790e781](https://github.com/bluelovers/tsdx/commit/790e7811bdb92b187af201a5742998def42ee5a9)), closes [#192](https://github.com/bluelovers/tsdx/issues/192)
* Fix lint command usage by husky and required files (#189) ([8197e0f](https://github.com/bluelovers/tsdx/commit/8197e0f2fd331870a6cd2cb4d0807ce6b41617e5)), closes [#189](https://github.com/bluelovers/tsdx/issues/189) [#7](https://github.com/bluelovers/tsdx/issues/7)
* Add local react fix to gitignore ([c6d2ef3](https://github.com/bluelovers/tsdx/commit/c6d2ef331a5f5844d1926a938a2d8af4b9b42de7))



# 0.9.0 "🔖　Miscellaneous" (2019-08-27)


### 🔖　Miscellaneous

* v0.9.0 ([8e2fbf1](https://github.com/bluelovers/tsdx/commit/8e2fbf169a468fba5bff1a0a9d2f9bcc79266761))
* Merge branch 'master' into v0.9 ([a1827e4](https://github.com/bluelovers/tsdx/commit/a1827e437e97035f72a91b6d80aaa74f68a23874))
* update babel-plugin-transform-async-to-promises dependency ([5838fe7](https://github.com/bluelovers/tsdx/commit/5838fe72de4955c3e480ccdcd540a99c71d54dd2))
* add fixture ([990f115](https://github.com/bluelovers/tsdx/commit/990f11571e93fdf97bc1356afca22c7964c08e52))
* document error extraction warning ([a7b09da](https://github.com/bluelovers/tsdx/commit/a7b09da15dd5f7f5c2c09acada99611e7ce483bc))
* make warning and invariant docs more descriptive ([2207cee](https://github.com/bluelovers/tsdx/commit/2207cee0f43012c7c7fb5fc16737877c50e4a5ad))
* fix minor misunderstanding in docs ([0224fac](https://github.com/bluelovers/tsdx/commit/0224facc21f3e33b92554b4fd5af92a4bd5e48ae))
* update docs for boolean extractErrors ([111926f](https://github.com/bluelovers/tsdx/commit/111926f3e82bb7c04b89b81fa87431bde8b8e34c))
* Document customization ([bf6731f](https://github.com/bluelovers/tsdx/commit/bf6731f13b31d72af9c7bcc24576e34b836d6b71))
* Add ability to extend babel and rollup ([50f2d5e](https://github.com/bluelovers/tsdx/commit/50f2d5e6e9db3e6e3e72a66cdb7514ef16d7d4f9))
* Just default to React's url for errors by default ([d346cc3](https://github.com/bluelovers/tsdx/commit/d346cc398f7db8a3fca70198dbc0146dcc7f6702))



# 0.8.0 "🔖　Miscellaneous" (2019-08-14)


### 🔖　Miscellaneous

* v0.8.0 ([73b152e](https://github.com/bluelovers/tsdx/commit/73b152eca021ab4897efa92d8ec3abb893fc8b96))
* Add comma after lint command ([ef5a9c2](https://github.com/bluelovers/tsdx/commit/ef5a9c298d8bf0cb1a99307836577546aebc4fbe))
* Update README.md ([c36c1a8](https://github.com/bluelovers/tsdx/commit/c36c1a814bbf41e7e27ca71aca2c76a7957a108d))
* Add tsdx lint command to new project pkg.json ([5a319ac](https://github.com/bluelovers/tsdx/commit/5a319ac2868ea3be29d16aa1a5a9c603e3856721))
* GitHub CI (#177) ([dd4123d](https://github.com/bluelovers/tsdx/commit/dd4123d8ed3be40509654739bc77a1b51d5b958e)), closes [#177](https://github.com/bluelovers/tsdx/issues/177)
* Add tsdx lint command (#99) ([e2f2983](https://github.com/bluelovers/tsdx/commit/e2f2983de6587e5d04523289beb5e3d79e9b92c7)), closes [#99](https://github.com/bluelovers/tsdx/issues/99)
* Add some more info about extractErrors ([1a2e50c](https://github.com/bluelovers/tsdx/commit/1a2e50c5d79f1ae1ab78538a399b9421d90e5815))
* Update readme for errors ([e4da38c](https://github.com/bluelovers/tsdx/commit/e4da38cf887c3043888a65db069310e56836b960))
* Update createJestConfig.ts `testMatch` to allow for other folder… (#159) ([f6ecdc9](https://github.com/bluelovers/tsdx/commit/f6ecdc9d39766dd7925e861bd6c27854b3135175)), closes [#159](https://github.com/bluelovers/tsdx/issues/159)
* Ignore esm cache's locally ([06b9b68](https://github.com/bluelovers/tsdx/commit/06b9b688a8880b3a9277782daade254ee7631e7c))
* Add error code extract and transform (#138) ([a20429d](https://github.com/bluelovers/tsdx/commit/a20429df9f990ad40a799802192c99111354afe5)), closes [#138](https://github.com/bluelovers/tsdx/issues/138)
* Provide ability to preserve console output during watch (#158) ([37d7664](https://github.com/bluelovers/tsdx/commit/37d7664dd3953994f44761d490390c56e5048987)), closes [#158](https://github.com/bluelovers/tsdx/issues/158)
* add netlify deploy instructions to react readme (#157) ([a382fd2](https://github.com/bluelovers/tsdx/commit/a382fd234b3e4a7dfa2071b6de3feddecc0b63f3)), closes [#157](https://github.com/bluelovers/tsdx/issues/157)
* Add template flag to create command (#163) ([8247f0a](https://github.com/bluelovers/tsdx/commit/8247f0aef1776b4d46d53aa3fd85d1c995747a9c)), closes [#163](https://github.com/bluelovers/tsdx/issues/163)
* Gracefully exit with code 1 when build failed (#160) ([c850b5c](https://github.com/bluelovers/tsdx/commit/c850b5c9a4a5e86979b99a38c30370ab38ed54a3)), closes [#160](https://github.com/bluelovers/tsdx/issues/160)
* Add doctype to react template html file ([cfc12fe](https://github.com/bluelovers/tsdx/commit/cfc12fe79a89280042b83d988c7d2d15ae6ee1de))
* add custom tsconfig flag usage to readme ([eef0b31](https://github.com/bluelovers/tsdx/commit/eef0b31c5fa2c455baafd52e038e385089e04930))



## 0.7.2 "🔖　Miscellaneous" (2019-06-19)


### 🔖　Miscellaneous

* v0.7.2 ([460d769](https://github.com/bluelovers/tsdx/commit/460d7695b99ad5d743cbeab0cd73a21eeeee0399))
* fixed issue mentioned in #148 - Gitignore contains '.rts2_cache_esm' (#149) ([98cf1db](https://github.com/bluelovers/tsdx/commit/98cf1dbbf862e9c5e3ef305eca819abbf515e590)), closes [#148](https://github.com/bluelovers/tsdx/issues/148) [#149](https://github.com/bluelovers/tsdx/issues/149) [#148](https://github.com/bluelovers/tsdx/issues/148) [#148](https://github.com/bluelovers/tsdx/issues/148)



## 0.7.1 "🔖　Miscellaneous" (2019-06-18)


### 🔖　Miscellaneous

* v0.7.1 ([6a46b80](https://github.com/bluelovers/tsdx/commit/6a46b801f86716e0a9047147376e9aafb9fbe0f6))
* Fix module field in template pkg.json ([ab22779](https://github.com/bluelovers/tsdx/commit/ab22779882af546fe23534aefddcf7c25b2094ec))



# 0.7.0 "🔖　Miscellaneous" (2019-06-18)


### 🔖　Miscellaneous

* v0.7.0 ([c5c7713](https://github.com/bluelovers/tsdx/commit/c5c77137e5a271b1f09f682c49303c2d83afb204))
* strip package scope in safePackageName function (#146) ([4422366](https://github.com/bluelovers/tsdx/commit/44223665a470eaff225f6d49a1722496f057cf70)), closes [#146](https://github.com/bluelovers/tsdx/issues/146)
* No env specific bundle for ESM (#142) ([0f9d964](https://github.com/bluelovers/tsdx/commit/0f9d9642f8de650fd4baa218713ab00eda37044a)), closes [#142](https://github.com/bluelovers/tsdx/issues/142)
* Don't depend on specific TS version (#147) ([830e104](https://github.com/bluelovers/tsdx/commit/830e104039037fb5cf2739832549655ffcbac5ea)), closes [#147](https://github.com/bluelovers/tsdx/issues/147)
* Update README.md ([d837fa3](https://github.com/bluelovers/tsdx/commit/d837fa34ee535c6f3fc47c5fd90e109c78e7ef19))
* use profiler build of react for playground ([943648e](https://github.com/bluelovers/tsdx/commit/943648edb06cd131f2c1751120cd1301804b480b)), closes [/github.com/palmerhq/tsdx/issues/137#issuecomment-500487628](https://github.com//github.com/palmerhq/tsdx/issues/137/issues/issuecomment-500487628)
* Fix dependecines => dependencies (#131) ([d75f548](https://github.com/bluelovers/tsdx/commit/d75f548924698c8c3304a58653ab7b094d918d0d)), closes [#131](https://github.com/bluelovers/tsdx/issues/131)
* Merge branch 'master' of github.com:jaredpalmer/tsdx ([2134755](https://github.com/bluelovers/tsdx/commit/213475516ba898070ca7308d86d0f3a36ac121d9))
* Run prettier on contributing.md ([0cd316c](https://github.com/bluelovers/tsdx/commit/0cd316cab7a537a9a9d1e021fbd23725796b4cb1))
* Remove UMD format from default build outputs (#126) ([e81f5a6](https://github.com/bluelovers/tsdx/commit/e81f5a6e44b1026e27030ac5fa1c21e0e09d22bf)), closes [#126](https://github.com/bluelovers/tsdx/issues/126)
* Add spiffy ascii art to tsdx create (#129) ([c7f58a1](https://github.com/bluelovers/tsdx/commit/c7f58a1b943522fd0975ac4e0e8dc9b3093f21cf)), closes [#129](https://github.com/bluelovers/tsdx/issues/129)
* Fix --format=es (#128) ([47fb723](https://github.com/bluelovers/tsdx/commit/47fb7238a538691ccb20650ee5387d1ae835629f)), closes [#128](https://github.com/bluelovers/tsdx/issues/128)



## 0.6.1 "🔖　Miscellaneous" (2019-05-31)


### ✨　Features

* **custom-tsconfig:** Add ability to specify custom tsconfig.json ([#124](https://github.com/bluelovers/tsdx/issues/124)) ([22ee1d0](https://github.com/bluelovers/tsdx/commit/22ee1d09b59bf0f5cf1f69983c3ff28395cfdbfd))


### 🔖　Miscellaneous

* v0.6.1 ([e1c3c68](https://github.com/bluelovers/tsdx/commit/e1c3c68bef7599b16a14849ec09e82cd6993187c))
* Use require.resolve for @babel/preset-env ([823acc9](https://github.com/bluelovers/tsdx/commit/823acc943ab22d5b60781d6b3c52b1ab4d476a5d))
* Fix React template .gitignore (#123) ([8d9d478](https://github.com/bluelovers/tsdx/commit/8d9d4787dd0de0fa89b7dbb0c11e43baaf8337af)), closes [#123](https://github.com/bluelovers/tsdx/issues/123)
* Document react template usage with lerna (#119) ([2567ff8](https://github.com/bluelovers/tsdx/commit/2567ff8c0412877401055f276b3eb53238e01ea6)), closes [#119](https://github.com/bluelovers/tsdx/issues/119)



# 0.6.0 "🔖　Miscellaneous" (2019-05-29)


### 🔖　Miscellaneous

* v0.6.0 ([1f6ff56](https://github.com/bluelovers/tsdx/commit/1f6ff5666f568e3d3110825c5ed61070b30f0a8f))
* Better compilation via Babel (#117) ([b6492a1](https://github.com/bluelovers/tsdx/commit/b6492a193d8b6d2ae536492aac41690e3f80d0b3)), closes [#117](https://github.com/bluelovers/tsdx/issues/117)
* @babel/preset-env (#102) ([988cc1f](https://github.com/bluelovers/tsdx/commit/988cc1f5bc80624b8c9541bb7133b4d7ce377e3e)), closes [#102](https://github.com/bluelovers/tsdx/issues/102)



## 0.5.12 "🔖　Miscellaneous" (2019-05-28)


### 🔖　Miscellaneous

* v0.5.12 ([779a7c3](https://github.com/bluelovers/tsdx/commit/779a7c35cbb44c8f7ecd5f4fb652dc17b0313828))
* Remove esnext target override from ts rollup config. Make es5 the default target. (#111) ([e06d690](https://github.com/bluelovers/tsdx/commit/e06d690efde18a7653dbb9aa7d416cd572ef55be)), closes [#111](https://github.com/bluelovers/tsdx/issues/111)
* Update CONTRIBUTING.md ([e040514](https://github.com/bluelovers/tsdx/commit/e0405148f4ecdb2eace9660bff7c7ad6606e2a7c))
* Update CONTRIBUTING.md ([9cc322e](https://github.com/bluelovers/tsdx/commit/9cc322e05529576f88d501692a7377747487a30b))
* Create CONTRIBUTING.md (#108) ([779e156](https://github.com/bluelovers/tsdx/commit/779e156858eb484fd611a98452289cc3fb0151a1)), closes [#108](https://github.com/bluelovers/tsdx/issues/108)
* Add prepare npm task ([74c9a9d](https://github.com/bluelovers/tsdx/commit/74c9a9db69ff2dbef98291a4b79abaed6390b767))



## 0.5.11 "🔖　Miscellaneous" (2019-05-16)


### 🔖　Miscellaneous

* v0.5.11 ([efda739](https://github.com/bluelovers/tsdx/commit/efda739ac56f2daf6f063a0d9852a5579d01a8b2))
* Cosmetic change ([57cb370](https://github.com/bluelovers/tsdx/commit/57cb3701260f8f0f7e81fe83f7f863c7303c75d7))



## 0.5.10 "🔖　Miscellaneous" (2019-05-16)


### 🔖　Miscellaneous

* v0.5.10 ([4870b9b](https://github.com/bluelovers/tsdx/commit/4870b9b82407457ff8cf8a8ff5308f6abca6ac7f))
* Fix rollup config ([71817a3](https://github.com/bluelovers/tsdx/commit/71817a33628983ee8a3adb4d10e852b5895d7a00))
* Turn off lodash replacement in cjs ([af526a5](https://github.com/bluelovers/tsdx/commit/af526a5fc672694bdef543da036af890427568a9))
* add initial React user guide (#74) ([f01da2e](https://github.com/bluelovers/tsdx/commit/f01da2ec39046780b6eed4bb1387eb706e54549d)), closes [#74](https://github.com/bluelovers/tsdx/issues/74)
* document rollup config treeshaking (#98) ([73daf23](https://github.com/bluelovers/tsdx/commit/73daf232e8ffe5e4b4e1482dd8226f465fe7d745)), closes [#98](https://github.com/bluelovers/tsdx/issues/98)
* fix minor typo ([d98c6df](https://github.com/bluelovers/tsdx/commit/d98c6df20d6682f003d6be4e3f3899735462f1c4))
* Document some of the optimizations (#97) ([71212dd](https://github.com/bluelovers/tsdx/commit/71212dd7a8955463fbb9c3a8f4e97c986d5e40ec)), closes [#97](https://github.com/bluelovers/tsdx/issues/97)



## 0.5.9 "🔖　Miscellaneous" (2019-05-10)


### 🔖　Miscellaneous

* v0.5.9 ([0f714f7](https://github.com/bluelovers/tsdx/commit/0f714f7208f486af9e533e1f93e44899773555fb))
* Explicitly specify ts and tsx extensions in babel options (#96) ([6512b46](https://github.com/bluelovers/tsdx/commit/6512b46a7c7c04779046e93e82d6798f03ee0b72)), closes [#96](https://github.com/bluelovers/tsdx/issues/96)
* add "yarn build" for example ([8033699](https://github.com/bluelovers/tsdx/commit/8033699d02835f31f1ae3b9797e4b70381151f5d))



## 0.5.8 "🔖　Miscellaneous" (2019-05-08)


### 🔖　Miscellaneous

* v0.5.8 ([bafb0c8](https://github.com/bluelovers/tsdx/commit/bafb0c8943986a5f40e451894c4217457b4f2488))
* Remove writing to jest config (#92) ([437bcd0](https://github.com/bluelovers/tsdx/commit/437bcd0a22d544f9578d97466209848c845256a3)), closes [#92](https://github.com/bluelovers/tsdx/issues/92)
* fix external module detection on Windows (#89) ([78bb42f](https://github.com/bluelovers/tsdx/commit/78bb42fff59e313d6d5d3eca36da0e5cd707f49f)), closes [#89](https://github.com/bluelovers/tsdx/issues/89)
* use parcel's aliasing for react template example deps (#88) ([5a5b9ac](https://github.com/bluelovers/tsdx/commit/5a5b9ac9f465b3bea6b96c45793ac285fb12feb4)), closes [#88](https://github.com/bluelovers/tsdx/issues/88)



## 0.5.7 "🔖　Miscellaneous" (2019-05-06)


### 🔖　Miscellaneous

* v0.5.7 ([b8cb056](https://github.com/bluelovers/tsdx/commit/b8cb05673601ce36a789486153417352a8a401ac))
* Fix paths again oops ([a738da5](https://github.com/bluelovers/tsdx/commit/a738da5ca3bda422a141db50ab16ce690a0b2eed))
* Merge branch 'master' of github.com:jaredpalmer/tsdx ([0aab2f3](https://github.com/bluelovers/tsdx/commit/0aab2f3f98329a975a9372be35bb375352da71a4))
* Turn off size snapshot (#81) ([c2b9421](https://github.com/bluelovers/tsdx/commit/c2b9421e15c528c3b8aa835549c290693bdc9130)), closes [#81](https://github.com/bluelovers/tsdx/issues/81)
* Turn off size snapshop ([97f2a12](https://github.com/bluelovers/tsdx/commit/97f2a12fbb7343443c6818e299552c71c671024f))



## 0.5.6 "🔖　Miscellaneous" (2019-05-03)


### 🐛　Bug Fixes

* remove falsey build configs ([#77](https://github.com/bluelovers/tsdx/issues/77)) ([cce9d53](https://github.com/bluelovers/tsdx/commit/cce9d53cc88fd22675e20697619661738cdc07b5))


### ✨　Features

* use tslib by default ([#73](https://github.com/bluelovers/tsdx/issues/73)) ([01bc516](https://github.com/bluelovers/tsdx/commit/01bc516b3f8c0c9f0d3c3febfdcbeef8cdf7f7f5))


### 📚　Documentation

* **readme:** specify Jest v24 is used.  Clarify jsdom flag ([#68](https://github.com/bluelovers/tsdx/issues/68)) ([1087983](https://github.com/bluelovers/tsdx/commit/108798307afe0e61a667281b3ba280327338f817))


### 🔖　Miscellaneous

* v0.5.6 ([e2d6ba3](https://github.com/bluelovers/tsdx/commit/e2d6ba3f64119dc2c87838b8bdf0ffb808a66595))
* Write Jest configuration file (#75) ([24f10af](https://github.com/bluelovers/tsdx/commit/24f10af81b15527e3aae5b8484995cc9332e8265)), closes [#75](https://github.com/bluelovers/tsdx/issues/75)
* Catch + throw errors before passing to p-estimator ([851da83](https://github.com/bluelovers/tsdx/commit/851da83213126271ca085fc8420a2a0ceadcd3a5))
* Merge branch 'master' of github.com:jaredpalmer/tsdx ([1f6a1b6](https://github.com/bluelovers/tsdx/commit/1f6a1b6819bb17678aa417f0df5349bec12f59ac))
* Use require.resolve for babel plugins ([29fb3c8](https://github.com/bluelovers/tsdx/commit/29fb3c851dd5b39cdd59559e70c8e488f265b135))
* Fix testMatch to find test files correctly (#71) ([a2365db](https://github.com/bluelovers/tsdx/commit/a2365db7b437b958f2c8699255bf8b19fae36b5b)), closes [#71](https://github.com/bluelovers/tsdx/issues/71) [#62](https://github.com/bluelovers/tsdx/issues/62)



## 0.5.5 "🔖　Miscellaneous" (2019-05-01)


### 🔖　Miscellaneous

* v0.5.5 ([c817400](https://github.com/bluelovers/tsdx/commit/c8174003262fd7ac2d99991e2a050557f07f1ace))
* Specify peerDeps in react template ([9f5c6de](https://github.com/bluelovers/tsdx/commit/9f5c6de9f8c7472fcd0dbbfe15aa18434e742d9f))
* Create an entry file during watch cmd (#66) ([9b90904](https://github.com/bluelovers/tsdx/commit/9b90904a28015bb03ffa0835284c3650eee1c256)), closes [#66](https://github.com/bluelovers/tsdx/issues/66)
* Don't add --watchAll by default in tsdx test (#65) ([453e725](https://github.com/bluelovers/tsdx/commit/453e725591615ae3148097d5b91f8dc36b4226f7)), closes [#65](https://github.com/bluelovers/tsdx/issues/65)
* Update README.md ([f317218](https://github.com/bluelovers/tsdx/commit/f31721845bd5eb96ffa1dcc6fc256e7854d7cb5c))



## 0.5.4 "🔖　Miscellaneous" (2019-04-30)


### 🔖　Miscellaneous

* v0.5.4 ([ee5e7e5](https://github.com/bluelovers/tsdx/commit/ee5e7e5d292b72f9dbee7f25ccbe741b10e60ea1))
* Fix npm package files ([0036e43](https://github.com/bluelovers/tsdx/commit/0036e433e4d1ff39bf6027e00a4843dc624e7a78))



## 0.5.3 "🔖　Miscellaneous" (2019-04-30)


### 🔖　Miscellaneous

* v0.5.3 ([5509625](https://github.com/bluelovers/tsdx/commit/550962575098bebcf5be33f9d1610909a2bb1109))
* Add react template with parcel playground (#59) ([02630a8](https://github.com/bluelovers/tsdx/commit/02630a8e89a73e8f3c897405a1edb7d52dae8d9b)), closes [#59](https://github.com/bluelovers/tsdx/issues/59)



## 0.5.2 "🔖　Miscellaneous" (2019-04-30)


### 🔖　Miscellaneous

* v0.5.2 ([06e61fa](https://github.com/bluelovers/tsdx/commit/06e61fa85230c93ead93a63d1d107a265cd80e3d))
* opt out of collapse_vars in terser (#58) ([abddb2d](https://github.com/bluelovers/tsdx/commit/abddb2d73d9fb1be028c9fd3e2d55c04b8db2d9f)), closes [#58](https://github.com/bluelovers/tsdx/issues/58)
* Turn on noImplicitAny (#57) ([df39d02](https://github.com/bluelovers/tsdx/commit/df39d021440a5d2a2b4932b0896872576fc73bd1)), closes [#57](https://github.com/bluelovers/tsdx/issues/57)
* Convert source to TypeScript (#54) ([7033756](https://github.com/bluelovers/tsdx/commit/70337566f88421a7bf1e8071f1fc971a9691cece)), closes [#54](https://github.com/bluelovers/tsdx/issues/54)
* Move build into its own step in circle ([8310ead](https://github.com/bluelovers/tsdx/commit/8310eadedaf381fda2c8adb0437e39f25d9df366))
* Update README.md ([26616f5](https://github.com/bluelovers/tsdx/commit/26616f536e766a489e9a821a29978f7550423108))



## 0.5.1 "🔖　Miscellaneous" (2019-04-30)


### 🔖　Miscellaneous

* v0.5.1 ([e96b98f](https://github.com/bluelovers/tsdx/commit/e96b98f4fd3807118e362cc412a8b408dc65cc02))
* Fix install ([30213c5](https://github.com/bluelovers/tsdx/commit/30213c5c180669a2026e39e9b729b378195916f8))



# 0.5.0 "🔖　Miscellaneous" (2019-04-30)


### ✨　Features

* use pretty-quick in "create" cmd ([a7f928a](https://github.com/bluelovers/tsdx/commit/a7f928ad24c9d7d46f24d58b2a458149999badd0))
* use pretty-quick ([7cb332a](https://github.com/bluelovers/tsdx/commit/7cb332a4f3b7a79f1efd0d379f3be17180482ec7))


### 🛠　Build System

* remove "prepare" script ([0643387](https://github.com/bluelovers/tsdx/commit/0643387813ffda025304b5ea2c7020425ee10c68))


### 🔖　Miscellaneous

* v0.5.0 ([ade861d](https://github.com/bluelovers/tsdx/commit/ade861d46d1c323358096b165496deb062929461))
* Gracefully prompt if folder exists already (#53) ([61bd22f](https://github.com/bluelovers/tsdx/commit/61bd22fc311df2090465e5f305d9c67b4a097d4b)), closes [#53](https://github.com/bluelovers/tsdx/issues/53)
* Use pretty-quick in "create" cmd (#51) ([f479d03](https://github.com/bluelovers/tsdx/commit/f479d034f48f4373bacf35c7cb7ae59684790cb3)), closes [#51](https://github.com/bluelovers/tsdx/issues/51)
* Gracefully prompt if folder exists already ([58089cc](https://github.com/bluelovers/tsdx/commit/58089ccc2a0c4e9bd943319ab8cfee03d461a480))
* Use npm, if yarn is not installed ([5624c3b](https://github.com/bluelovers/tsdx/commit/5624c3b8239152a16daf4af3a9d3cc75e3d032f9))
* Update README.md ([fe33f46](https://github.com/bluelovers/tsdx/commit/fe33f46c0bd6c71502416f43ae901b348c0815f1))
* Upgrade to jest 24 + ts-jest (#47) ([9d8ee2c](https://github.com/bluelovers/tsdx/commit/9d8ee2c83b4bb4094525f33e3f13ef6ce1a3040d)), closes [#47](https://github.com/bluelovers/tsdx/issues/47)
* Add tests and fixtures ([89c0470](https://github.com/bluelovers/tsdx/commit/89c0470fef6f664bf8a8ce4b7d233395f42f62f1))
* replace f**k in template (#46) ([b07805a](https://github.com/bluelovers/tsdx/commit/b07805aa17ba279da883cd0f3128a42d06fdb755)), closes [#46](https://github.com/bluelovers/tsdx/issues/46)
* Remove unused variable ([974805c](https://github.com/bluelovers/tsdx/commit/974805c879b69c164bc9ada1bb5b9a5485d6b43f))
* Add prettier to template (#45) ([c31ba11](https://github.com/bluelovers/tsdx/commit/c31ba11823e466817736547ba58bfe9db1b1d716)), closes [#45](https://github.com/bluelovers/tsdx/issues/45)
* Upgrade to jest 24 + ts-jest ([29d6758](https://github.com/bluelovers/tsdx/commit/29d67586862ced22b5e0f553bdb5bfc0c6f9161b))
* replace explicits ([be7021b](https://github.com/bluelovers/tsdx/commit/be7021bfef659dc900763ad333b1b5dd84d3165f))



## 0.4.2 "🔖　Miscellaneous" (2019-04-30)


### 🔖　Miscellaneous

* v0.4.2 ([d195997](https://github.com/bluelovers/tsdx/commit/d1959972d7bfd7eb9e59dd690bd0f8295939c5f1))
* Fix moveTypes on build ([cdfbfe8](https://github.com/bluelovers/tsdx/commit/cdfbfe8f0f6b01abecd2a890a7bd67bf54941425))
* Add prettier, husky, lint-staged to template ([570b9c5](https://github.com/bluelovers/tsdx/commit/570b9c58f21be3256fc6fe9e48a21f6e14273739))
* Fix lint-staged and husky internally ([c4bd98b](https://github.com/bluelovers/tsdx/commit/c4bd98b1f4994b38f76973c698ff3e3c8170c38b))
* It’s back ([3738f88](https://github.com/bluelovers/tsdx/commit/3738f88975c90cf67841ab410107ab2ee440d08f))
* Update README.md ([7213a66](https://github.com/bluelovers/tsdx/commit/7213a669073a19a8cfe42b87d53f72158eaf4d5c))
* Update README.md ([731f4af](https://github.com/bluelovers/tsdx/commit/731f4af81cf9eae08b8bae7dedd1b8ad9eceba97))
* Update README.md ([1344b7b](https://github.com/bluelovers/tsdx/commit/1344b7b50e0c33d124c291d4324d41f6615f2e15))
* Add Yarn resolutions link ([93c19a1](https://github.com/bluelovers/tsdx/commit/93c19a13e63c6a4aa8b4be5c2e9f85a040febf73))



## 0.4.1 "🔖　Miscellaneous" (2019-04-29)


### 🔖　Miscellaneous

* v0.4.1 ([2a9d2e4](https://github.com/bluelovers/tsdx/commit/2a9d2e4901ac12f8a597129eb5c6dd33063aed3a))
* Bump deps ([ae6ee4e](https://github.com/bluelovers/tsdx/commit/ae6ee4e692ced330b5af32c61bcd14f0a44777f9))
* Fix shebang plugin ([3f8d25e](https://github.com/bluelovers/tsdx/commit/3f8d25e96a6c83f5cadcbd987d8dcdc58c68628d))
* Fix import ([9d68a0e](https://github.com/bluelovers/tsdx/commit/9d68a0e431e000b2d7d0068035c03ea698adde6e))



# 0.4.0 "🔖　Miscellaneous" (2019-04-29)


### 🔖　Miscellaneous

* v0.4.0 ([64559f8](https://github.com/bluelovers/tsdx/commit/64559f8ae610b02996397855378063cdd087c871))
* Finish upgrade to rollup 1.0 ([165d522](https://github.com/bluelovers/tsdx/commit/165d522156ef88cd081fe9789e6afcb8ff84b59f))
* Update README.md ([21b255b](https://github.com/bluelovers/tsdx/commit/21b255bac6052f60177dc20af7cf21555ddb889d))
* Use safePackageName to name file ([e0566a3](https://github.com/bluelovers/tsdx/commit/e0566a36dd6936b5c46273b5885c8c6191566fca))
* Bump deps to rollup 1.0 ([7ba586b](https://github.com/bluelovers/tsdx/commit/7ba586b220eedc6f5ccd1bcd232d8e87b72a1d61))
* Add a description to pkg.json ([0f3e33e](https://github.com/bluelovers/tsdx/commit/0f3e33e9060d6094011897bedd31f071e352697d))
* Add metadata and update readme ([242b8d6](https://github.com/bluelovers/tsdx/commit/242b8d6437b5ceaadaa58dcb16b771ec052e92e6))



## 0.3.4 "🔖　Miscellaneous" (2019-04-04)


### 🔖　Miscellaneous

* v0.3.4 ([316ee0e](https://github.com/bluelovers/tsdx/commit/316ee0e28dde909bc5394e8bab32eb08b9a9566b))
* Update README.md ([af2a61a](https://github.com/bluelovers/tsdx/commit/af2a61a9863ffcdf8430993e675cc090b4693c8a))
* Update README.md ([f9dabb2](https://github.com/bluelovers/tsdx/commit/f9dabb2635ca27f8adced182de276afa97d4d849))



## 0.3.3 "🔖　Miscellaneous" (2019-02-02)


### 🔖　Miscellaneous

* v0.3.3 ([c6a0fd4](https://github.com/bluelovers/tsdx/commit/c6a0fd4c8b41471744c3e8dfdefd69b1a5c8604d))
* Clear console during watch mode ([07e0f25](https://github.com/bluelovers/tsdx/commit/07e0f25c717268fb1ffa94a2169b7fac3fbf24eb))
* Better watch and build output ([e8455d1](https://github.com/bluelovers/tsdx/commit/e8455d119f285fffb68bb3e018fe3e905cb0ad84))
* Silence builds ([a8fe72b](https://github.com/bluelovers/tsdx/commit/a8fe72bf77f7fb446745ba49e4177c744f609698))
* Fix UMD builds ([21da2bb](https://github.com/bluelovers/tsdx/commit/21da2bb3fc849b026a02bd7afa0e549f00125d02))



## 0.3.2 "🔖　Miscellaneous" (2019-01-31)


### 🔖　Miscellaneous

* v0.3.2 ([ef50824](https://github.com/bluelovers/tsdx/commit/ef508249e3ac3ed0ee6340600072dc062619cd41))
* Add prepare task to template ([d50e9d8](https://github.com/bluelovers/tsdx/commit/d50e9d87442ae3e4461012c32bec7f1f9b4d92df))



## 0.3.1 "🔖　Miscellaneous" (2019-01-31)


### 🔖　Miscellaneous

* v0.3.1 ([3d30e20](https://github.com/bluelovers/tsdx/commit/3d30e20d91379ea0292d2b2477a6844059fdf240))
* Ensure that index.js file is properly injected for cjs builds. Fix #30 ([9eedb8d](https://github.com/bluelovers/tsdx/commit/9eedb8d438b1c3616cc7e433c90172705ab6b04b)), closes [#30](https://github.com/bluelovers/tsdx/issues/30)
* Add toc ([4296413](https://github.com/bluelovers/tsdx/commit/4296413d8af48efbfccae4814178294fba847673))
* Add more descriptive examples to cli ([420edea](https://github.com/bluelovers/tsdx/commit/420edea3443f97323ff98322c2f8b5271343a5ae))



# 0.3.0 "🔖　Miscellaneous" (2019-01-31)


### 🔖　Miscellaneous

* v0.3.0 ([7cfd353](https://github.com/bluelovers/tsdx/commit/7cfd3534729f115066cecd7edee7ba25857addd8))
* Only include specified formats ([18b6212](https://github.com/bluelovers/tsdx/commit/18b621247d53ec3cf943d927b8b72aa87ee1417d))
* Remove source requirement, sniff .ts or .tsx, add multi-entry ([acea30c](https://github.com/bluelovers/tsdx/commit/acea30ced01e2951e49bac950f1756877cb9f035))
* Update index.js ([bb828c7](https://github.com/bluelovers/tsdx/commit/bb828c7ff3ca94fb461ac8843e67cba2fe3fa030))
* Add template to files in package.json ([f7c1654](https://github.com/bluelovers/tsdx/commit/f7c16541a7b797befb41d518ed3ae50897bd359e))



## 0.2.5 "🔖　Miscellaneous" (2019-01-29)


### 🔖　Miscellaneous

* v0.2.5 ([765dddb](https://github.com/bluelovers/tsdx/commit/765dddbc9b4bc8faa13297f43544604033d61ca2))
* Fix build ([4cbb78b](https://github.com/bluelovers/tsdx/commit/4cbb78bcc828252253c6a57f2611fbe1587c3487))
* Comment where messages and output came from ([d8fafa8](https://github.com/bluelovers/tsdx/commit/d8fafa86ca97c5952c451dc18877a99e20ed2421))
* Fix tsconfig until we add self-compilation ([097bfdd](https://github.com/bluelovers/tsdx/commit/097bfdd531084b8e78a46161a1bef847e74bd3a8))
* Fix reference to ts-jest ([7e7a24a](https://github.com/bluelovers/tsdx/commit/7e7a24aab5e8343b014ea88bdc2d660d7bb3df2a))
* Fix source ([925dab2](https://github.com/bluelovers/tsdx/commit/925dab291012b9a1e81aca279d565e97edf80060))
* Fix the rest of the imports ([b9ab573](https://github.com/bluelovers/tsdx/commit/b9ab573185d8338e7f40a31c5f311f7582fbe110))
* Fix tsconfig ([cfa6cc2](https://github.com/bluelovers/tsdx/commit/cfa6cc22ec798801a4ae05b33b300604922c552c))
* Fix package json ([bd3649f](https://github.com/bluelovers/tsdx/commit/bd3649f2a59e672fae85798b9a2f8e612f385b11))
* Begin move to ts ([4c72f89](https://github.com/bluelovers/tsdx/commit/4c72f89b55b714e3530186d05c6dd8d48cb4076f))
* Merge pull request #15 from jaredpalmer/feature/logging ([6aa3ec1](https://github.com/bluelovers/tsdx/commit/6aa3ec1dcc54ac217f43820b0e1f173ec1d0129e)), closes [#15](https://github.com/bluelovers/tsdx/issues/15)
* Refactor, better logging ([f000603](https://github.com/bluelovers/tsdx/commit/f00060325912cdf29c6b66bd0b0b81713c94af75))
* Update README.md ([b2038ed](https://github.com/bluelovers/tsdx/commit/b2038edca16612755316fdf011af8b1f7a90a330))



## 0.2.4 "🔖　Miscellaneous" (2019-01-26)


### 🔖　Miscellaneous

* v0.2.4 ([73f648b](https://github.com/bluelovers/tsdx/commit/73f648b1748f72bc745e1912286d5690a9497a67))
* Fix typo ([3eab83b](https://github.com/bluelovers/tsdx/commit/3eab83b9c3ea8656af9add21a4bd70521d9d8835))
* Fix quick start ([5034270](https://github.com/bluelovers/tsdx/commit/50342708c5e76105af75945b27547af91f3dd534))



## 0.2.3 "🔖　Miscellaneous" (2019-01-26)


### 🔖　Miscellaneous

* v0.2.3 ([aff4ce3](https://github.com/bluelovers/tsdx/commit/aff4ce322634e8aabc1019192f9ff3d3281f5e51))
* Remove references to potentially undefined package.json ([8d67808](https://github.com/bluelovers/tsdx/commit/8d67808cbe510813d9a66f1c8cec3068ae609e5c))
* Don't need paths for create command ([105b65e](https://github.com/bluelovers/tsdx/commit/105b65e65de4217c8c091ad1e344001a3db5d97d))
* Fix package.json error ([7cee831](https://github.com/bluelovers/tsdx/commit/7cee8318d00a445562037934cce730287b0975b5))



## 0.2.2 "🔖　Miscellaneous" (2019-01-26)


### 🔖　Miscellaneous

* v0.2.2 ([bb00e80](https://github.com/bluelovers/tsdx/commit/bb00e803e2ea3b3cc3ed417dbde88e5ca5d81bed))
* Merge branch 'master' of github.com:jaredpalmer/tsdx ([19746de](https://github.com/bluelovers/tsdx/commit/19746de5bf4c96bcb60e608315e6ebc1c7fbbd1f))
* Fix ordering ([36ec388](https://github.com/bluelovers/tsdx/commit/36ec38842a6a71970a4cf2100817cc49e48a7cb7))
* Update README.md ([9862af8](https://github.com/bluelovers/tsdx/commit/9862af8ed6e0e01dd0efa1f1619cc9c42d33242c))



## 0.2.1 "🔖　Miscellaneous" (2019-01-26)


### 🔖　Miscellaneous

* v0.2.1 ([8216c9f](https://github.com/bluelovers/tsdx/commit/8216c9fa0d740cac304ca491281c898f57737405))
* Remove console.log until we can fix rollups output ([ee60107](https://github.com/bluelovers/tsdx/commit/ee60107fedafc043af1a98025c9484d73fa0f06e))



# 0.2.0 "🔖　Miscellaneous" (2019-01-26)


### 🔖　Miscellaneous

* v0.2.0 ([f0adaee](https://github.com/bluelovers/tsdx/commit/f0adaee81d0dca0b04672f517bfa1bbf6778a842))
* Add create command ([9010ecb](https://github.com/bluelovers/tsdx/commit/9010ecbda5121dba74c04edebd2b18ef447eda3e))
* Docs ([a246365](https://github.com/bluelovers/tsdx/commit/a246365295b3141af59f0ddd1920961230ac2333))
* Merge branch 'master' of github.com:jaredpalmer/tsdx ([dbf93a4](https://github.com/bluelovers/tsdx/commit/dbf93a4aa96aacc894806ced635c73974d244740))
* Add LICENSE ([c54721d](https://github.com/bluelovers/tsdx/commit/c54721d4bea5747a7cf052f313bd910132072673))
* Update README ([cd1a1fe](https://github.com/bluelovers/tsdx/commit/cd1a1fe09fe2a40ea2a5301e07c0900b13398b49))
* Create stale.yml ([03fd456](https://github.com/bluelovers/tsdx/commit/03fd45650112b4027d72dfb30ee5d04750a7b355))
* Update issue templates ([c5a8efe](https://github.com/bluelovers/tsdx/commit/c5a8efe7d7678df5e8d43960a8da66e3c88b831b))
* Tweak intro ([7942247](https://github.com/bluelovers/tsdx/commit/79422479a43591c4e7b8c50677f3360d63c92db9))
* Update README ([e58037d](https://github.com/bluelovers/tsdx/commit/e58037d821dcd61eb77bdc363d40f56ef334591c))
* Update README ([4f8331c](https://github.com/bluelovers/tsdx/commit/4f8331c43d4462f4cd851312917401c6bcbeba6f))
* Add/fix tsdx test ([3f3df68](https://github.com/bluelovers/tsdx/commit/3f3df68e61f71d5c01a4cb2b7704871407561bab))
* Merge branch 'master' of github.com:jaredpalmer/tsdx ([45818e1](https://github.com/bluelovers/tsdx/commit/45818e1230610b091288836bcd059b0141d6aa9f))
* add test setup ([6bbf077](https://github.com/bluelovers/tsdx/commit/6bbf07793424511cc245f62f52694925fe452342))
* fix lint-staged ([2648c1f](https://github.com/bluelovers/tsdx/commit/2648c1f2ab0346f88ffe7bb4f379aca027a4c71e))
* improved error logging, json support, treeshaking ([aae0d0b](https://github.com/bluelovers/tsdx/commit/aae0d0bb8ffff6cc6dd657f4320df64d8adb051e))
* Update README.md ([31af46f](https://github.com/bluelovers/tsdx/commit/31af46fd287cff1a67231eee35d8bcf4f22ddfb7))
* initizzle this shizzle ([8ee9ead](https://github.com/bluelovers/tsdx/commit/8ee9ead756c4f2998ed8e2a077e842a1441a8db1))
