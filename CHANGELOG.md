## [1.4.2](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.4.1...v1.4.2) (2026-12-09)


### Bug Fixes

* **deps:** update dependency esbuild to v0.28.2 ([#111](https://github.com/adobe/helix-deploy-plugin-edge/issues/111)) ([b123ce4](https://github.com/adobe/helix-deploy-plugin-edge/commit/b123ce42e041fdcb9378ccff9356bb1c051ec70e))

## [1.4.1](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.4.0...v1.4.1) (2026-12-08)


### Bug Fixes

* **deps:** allow @adobe/helix-deploy 14 ([7784a68](https://github.com/adobe/helix-deploy-plugin-edge/commit/7784a684a4e3720f85b784b7049f2755d884620a))

# [1.4.0](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.3.2...v1.4.0) (2026-12-04)


### Bug Fixes

* **deps:** update external fixes ([#102](https://github.com/adobe/helix-deploy-plugin-edge/issues/102)) ([abfa887](https://github.com/adobe/helix-deploy-plugin-edge/commit/abfa887d94aa0be82fb6fe3f7af904456801aa9f))
* exit mocha after tests so spawned runtimes cannot hang CI ([68c2de7](https://github.com/adobe/helix-deploy-plugin-edge/commit/68c2de7e8104f72eb87ff0b2cb52ae1d52be6ed9))


### Features

* add ESBuild-based edge bundler ([8312d9c](https://github.com/adobe/helix-deploy-plugin-edge/commit/8312d9c39af66448a01e696974ca080b628097d9))

## [1.3.2](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.3.1...v1.3.2) (2026-12-04)


### Bug Fixes

* **deps:** update dependency form-data to v4.0.6 [security] ([#101](https://github.com/adobe/helix-deploy-plugin-edge/issues/101)) ([02c05bc](https://github.com/adobe/helix-deploy-plugin-edge/commit/02c05bca528fd5533b0b1bbefe12ab89a9a78ec4))

## [1.3.1](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.3.0...v1.3.1) (2026-12-04)


### Bug Fixes

* **deps:** update adobe fixes ([#92](https://github.com/adobe/helix-deploy-plugin-edge/issues/92)) ([b2da4f2](https://github.com/adobe/helix-deploy-plugin-edge/commit/b2da4f27844e45118de9be027e56ea9a4c2eb138))
* stop logging on every request in the edge adapters ([75b602c](https://github.com/adobe/helix-deploy-plugin-edge/commit/75b602cdb30bd84f0a5c5aba272ac2c55d41183d))

# [1.3.0](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.2.3...v1.3.0) (2026-11-10)


### Bug Fixes

* adapt to @fastly/js-compute 3.43 module layout ([4db98dd](https://github.com/adobe/helix-deploy-plugin-edge/commit/4db98dda362d85e7db2c3c94adee75a31b35c422))
* add action parameter to logging-example integration tests ([d449f49](https://github.com/adobe/helix-deploy-plugin-edge/commit/d449f49863c893798f80ac22b39f9b2b365a0338))
* add eslint exceptions for intentional console usage and fastly:logger import ([d468a73](https://github.com/adobe/helix-deploy-plugin-edge/commit/d468a73ab1d86147c066304cccdaf647f37bd591))
* add required package.params to logging-example integration tests ([1da0479](https://github.com/adobe/helix-deploy-plugin-edge/commit/1da047935d3dc14a5b468b062e272484359aabc0))
* address PR review comments - simplify exports while maintaining Fastly API compatibility ([b940cd9](https://github.com/adobe/helix-deploy-plugin-edge/commit/b940cd96753b0e19eb745c369dc7e36ec624f9cd))
* change test path from /cache-demo/ to / ([234672e](https://github.com/adobe/helix-deploy-plugin-edge/commit/234672efdd7381c34f5002d6c9bd90ae95c37e8e)), closes [#82](https://github.com/adobe/helix-deploy-plugin-edge/issues/82)
* consolidate CacheOverride tests into edge-action fixture ([e570afa](https://github.com/adobe/helix-deploy-plugin-edge/commit/e570afaeccb6ffe76ebfc6c5509323e91d8a4239)), closes [#82](https://github.com/adobe/helix-deploy-plugin-edge/issues/82)
* correct integration test parameters and paths ([0b9ca25](https://github.com/adobe/helix-deploy-plugin-edge/commit/0b9ca25e3c99e762a3b9eac952a6b1e3035ba242)), closes [#82](https://github.com/adobe/helix-deploy-plugin-edge/issues/82)
* **deps:** update external fixes ([#95](https://github.com/adobe/helix-deploy-plugin-edge/issues/95)) ([7fe4b82](https://github.com/adobe/helix-deploy-plugin-edge/commit/7fe4b829c6d26a68f5ade96d77dd55cc52a2ec82))
* drop explicit backend option to allow dynamic registration ([9c91a3b](https://github.com/adobe/helix-deploy-plugin-edge/commit/9c91a3b4fc201816313d8a865aefd97b2167c4bc))
* exclude test fixtures from coverage calculation ([4c6233e](https://github.com/adobe/helix-deploy-plugin-edge/commit/4c6233e881933d4f00f62127f1d4bfdef63e8dad))
* replace unreliable httpbin.org with www.aem.live in edge-action fixture ([4fa48a3](https://github.com/adobe/helix-deploy-plugin-edge/commit/4fa48a3bf8925454f6a57f53e7e0321a1219da57))
* use minified JSON in logging-example fixture ([d473203](https://github.com/adobe/helix-deploy-plugin-edge/commit/d473203ba43b2b0bc653b0ca2d3b744f77014778))
* use native fetch instead of execa for HTTP tests ([ce5d813](https://github.com/adobe/helix-deploy-plugin-edge/commit/ce5d8135a0c9ac9a64bb9a2fc877ed544bcf8715))


### Features

* export CacheOverride API for cross-platform cache control ([2b13337](https://github.com/adobe/helix-deploy-plugin-edge/commit/2b13337abb6c74024f21c6da282cb58edccdc948)), closes [#82](https://github.com/adobe/helix-deploy-plugin-edge/issues/82)
* implement context.log with Fastly logger multiplexing and Cloudflare tail worker support ([af1caeb](https://github.com/adobe/helix-deploy-plugin-edge/commit/af1caebdb9d7957db14344ca24e6c2acd940f558)), closes [#79](https://github.com/adobe/helix-deploy-plugin-edge/issues/79) [#79](https://github.com/adobe/helix-deploy-plugin-edge/issues/79)
* **test:** add cache-demo fixture for CacheOverride API ([6491882](https://github.com/adobe/helix-deploy-plugin-edge/commit/64918822609faacbe556527c7223e316ea42ed57))

## [1.2.3](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.2.2...v1.2.3) (2025-11-24)


### Bug Fixes

* **deps:** update external fixes ([#91](https://github.com/adobe/helix-deploy-plugin-edge/issues/91)) ([f713084](https://github.com/adobe/helix-deploy-plugin-edge/commit/f7130847ca847a35bb815daa2efa2cf737806225))

## [1.2.2](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.2.1...v1.2.2) (2025-11-24)


### Bug Fixes

* **deps:** update dependency @adobe/fastly-native-promises to v3.0.19 ([#90](https://github.com/adobe/helix-deploy-plugin-edge/issues/90)) ([f164d1f](https://github.com/adobe/helix-deploy-plugin-edge/commit/f164d1fb13d46be3bd2a5a1d80b6edb595f60653))

## [1.2.1](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.2.0...v1.2.1) (2025-11-24)


### Bug Fixes

* enable workers.dev subdomain after deployment ([b7a7cd2](https://github.com/adobe/helix-deploy-plugin-edge/commit/b7a7cd2e21cfb4f361977d842faf883b7934c2d1))

# [1.2.0](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.1.17...v1.2.0) (2025-11-19)


### Features

* add concurrency control to deployment workflow ([4041224](https://github.com/adobe/helix-deploy-plugin-edge/commit/4041224a18bd8338156377e3b4592c725d9eec62))

## [1.1.17](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.1.16...v1.1.17) (2025-10-31)


### Bug Fixes

* **deps:** update dependency tar to v7.5.2 [security] ([#72](https://github.com/adobe/helix-deploy-plugin-edge/issues/72)) ([f101109](https://github.com/adobe/helix-deploy-plugin-edge/commit/f101109c74d69c54ad8cab27498b6858f47c080e))

## [1.1.16](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.1.15...v1.1.16) (2025-10-17)


### Bug Fixes

* upgrade @semantic-release/npm to 13.0.0 for provenance support ([b33367c](https://github.com/adobe/helix-deploy-plugin-edge/commit/b33367ccf0bc70180d6383f2476789f86c461a0a))

## [1.1.15](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.1.14...v1.1.15) (2025-10-17)


### Bug Fixes

* use correct provenance option name ([5f9c765](https://github.com/adobe/helix-deploy-plugin-edge/commit/5f9c765780cfdcc34fe4296e06efc0d2b31fa83c))

## [1.1.14](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.1.13...v1.1.14) (2025-10-17)


### Bug Fixes

* revert to default GITHUB_TOKEN, keep top-level permissions for OIDC ([be0f441](https://github.com/adobe/helix-deploy-plugin-edge/commit/be0f44151fdd351f4cd4786a8abf233bc2e5abde))
* use ADOBE_BOT_GITHUB_TOKEN and add top-level permissions for npm provenance ([11c0bf4](https://github.com/adobe/helix-deploy-plugin-edge/commit/11c0bf4cb92b1e4f1d9583cc77669bfa4a155f8c))

## [1.1.13](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.1.12...v1.1.13) (2025-10-17)


### Bug Fixes

* enable npm provenance to support automation token publishing with 2FA ([204f980](https://github.com/adobe/helix-deploy-plugin-edge/commit/204f98010f30cecc2725b036bb444c3b7a4ba468))

## [1.1.12](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.1.11...v1.1.12) (2025-10-17)


### Bug Fixes

* **deps:** update adobe fixes ([#68](https://github.com/adobe/helix-deploy-plugin-edge/issues/68)) ([109b1ff](https://github.com/adobe/helix-deploy-plugin-edge/commit/109b1ffe8894b113ed2aa7cdf369b78c17b04538))

## [1.1.11](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.1.10...v1.1.11) (2025-10-16)


### Bug Fixes

* update semantic-release to v25 and node to 24.x for OIDC ([e54371b](https://github.com/adobe/helix-deploy-plugin-edge/commit/e54371bafe2af50b3c87b0735a1274084aef5ecb))

## [1.1.10](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.1.9...v1.1.10) (2025-10-13)


### Bug Fixes

* **deps:** update external fixes ([#67](https://github.com/adobe/helix-deploy-plugin-edge/issues/67)) ([e7fa2a2](https://github.com/adobe/helix-deploy-plugin-edge/commit/e7fa2a2aaea015d1bc7358333655e3456cb7edf3))

## [1.1.9](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.1.8...v1.1.9) (2025-10-06)


### Bug Fixes

* **deps:** update external fixes ([#65](https://github.com/adobe/helix-deploy-plugin-edge/issues/65)) ([961be9d](https://github.com/adobe/helix-deploy-plugin-edge/commit/961be9d761b9316aa2a336478517bd4a54736dd9))

## [1.1.8](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.1.7...v1.1.8) (2025-09-19)


### Bug Fixes

* **deps:** update dependency @adobe/fastly-native-promises to v3.0.17 ([#63](https://github.com/adobe/helix-deploy-plugin-edge/issues/63)) ([1b0b321](https://github.com/adobe/helix-deploy-plugin-edge/commit/1b0b3214fb45524f0a33db86f29c0ba106df91e7))

## [1.1.7](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.1.6...v1.1.7) (2025-09-08)


### Bug Fixes

* **deps:** update external fixes ([#60](https://github.com/adobe/helix-deploy-plugin-edge/issues/60)) ([4d1d808](https://github.com/adobe/helix-deploy-plugin-edge/commit/4d1d808e965cd6f8c614265c2d4a94de90a7003e))

## [1.1.6](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.1.5...v1.1.6) (2025-07-29)


### Bug Fixes

* **deps:** update dependency form-data to v4.0.4 ([#53](https://github.com/adobe/helix-deploy-plugin-edge/issues/53)) ([0347b73](https://github.com/adobe/helix-deploy-plugin-edge/commit/0347b7358bbb5cfe607df953b1a6dc048f2fcfde))

## [1.1.5](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.1.4...v1.1.5) (2025-07-22)


### Bug Fixes

* **deps:** update dependency form-data to v4.0.4 [security] ([#54](https://github.com/adobe/helix-deploy-plugin-edge/issues/54)) ([cf84150](https://github.com/adobe/helix-deploy-plugin-edge/commit/cf84150bf5371268ac17776a168f41764b0851a9))

## [1.1.4](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.1.3...v1.1.4) (2025-07-22)


### Bug Fixes

* **deps:** update dependency @adobe/fastly-native-promises to v3.0.16 ([#52](https://github.com/adobe/helix-deploy-plugin-edge/issues/52)) ([19e7ca4](https://github.com/adobe/helix-deploy-plugin-edge/commit/19e7ca4bdd6b4ff4e75c384244301e28f301d358))

## [1.1.3](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.1.2...v1.1.3) (2025-06-09)


### Bug Fixes

* **deps:** update external fixes ([#42](https://github.com/adobe/helix-deploy-plugin-edge/issues/42)) ([a142f9c](https://github.com/adobe/helix-deploy-plugin-edge/commit/a142f9cf15df8e136c392d47d51e7be1a97ff830))

## [1.1.2](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.1.1...v1.1.2) (2025-06-09)


### Bug Fixes

* **deps:** update dependency @adobe/fastly-native-promises to v3.0.15 ([#41](https://github.com/adobe/helix-deploy-plugin-edge/issues/41)) ([8f30c9f](https://github.com/adobe/helix-deploy-plugin-edge/commit/8f30c9f202aab6b01b125f7166cfef98d1793f34))

## [1.1.1](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.1.0...v1.1.1) (2025-05-26)


### Bug Fixes

* **deps:** update dependency @adobe/fastly-native-promises to v3.0.14 ([#38](https://github.com/adobe/helix-deploy-plugin-edge/issues/38)) ([f59f340](https://github.com/adobe/helix-deploy-plugin-edge/commit/f59f34066aa5da7dcf0db44f7dbab0f223f26682))

# [1.1.0](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.0.10...v1.1.0) (2025-05-21)


### Bug Fixes

* **deps:** downgrade @fastly/js-compute to 3.25.0; update @adobe/fetch to 4.2.0 and other dependencies, add forced wait for fastly deployment to become effective ([0160335](https://github.com/adobe/helix-deploy-plugin-edge/commit/016033564baed2aa9a3ae9e4c9abd7cd678f82ac))
* **deps:** downgrade @fastly/js-compute to 3.27.2 for compatibility ([59c2d0d](https://github.com/adobe/helix-deploy-plugin-edge/commit/59c2d0d2bab0444077d128fb38f12098d92fdba3))
* **deps:** restore @fastly/js-compute to 3.34.0 with proper platform-independent package-lock.json ([ce235ed](https://github.com/adobe/helix-deploy-plugin-edge/commit/ce235edb76dcb4452a1e70e8664adc412bead9c7))
* **deps:** update @fastly/js-compute to version 3.26.0 ([52b59df](https://github.com/adobe/helix-deploy-plugin-edge/commit/52b59dfcc391bc312ded836db1c159092e6e6ecf))
* **deps:** update dependency @adobe/fastly-native-promises to v3.0.12 ([#25](https://github.com/adobe/helix-deploy-plugin-edge/issues/25)) ([faaa0a5](https://github.com/adobe/helix-deploy-plugin-edge/commit/faaa0a5b7f5411d8deef7bc3d29213b1d194928a))
* **deps:** update dependency @fastly/js-compute to v3.33.2 ([#30](https://github.com/adobe/helix-deploy-plugin-edge/issues/30)) ([876ed86](https://github.com/adobe/helix-deploy-plugin-edge/commit/876ed8639e7cb68106727040fde9f856bc3d33f6))
* **deps:** update external fixes ([989fb3e](https://github.com/adobe/helix-deploy-plugin-edge/commit/989fb3ee6b31f93aaa903b93448a802d4703c32d))
* **deps:** update external fixes ([#21](https://github.com/adobe/helix-deploy-plugin-edge/issues/21)) ([8e5ae94](https://github.com/adobe/helix-deploy-plugin-edge/commit/8e5ae949e5f66bb6582daa9568af5e9aab99194a))
* **deps:** update external fixes ([#24](https://github.com/adobe/helix-deploy-plugin-edge/issues/24)) ([abae82d](https://github.com/adobe/helix-deploy-plugin-edge/commit/abae82d4a8ba0f07aa34ed05b93127dfd4322495))
* **deps:** update external fixes ([#31](https://github.com/adobe/helix-deploy-plugin-edge/issues/31)) ([20475df](https://github.com/adobe/helix-deploy-plugin-edge/commit/20475df61c92b23ab1cbcea60c1ee1e1ec937ba8))
* **deps:** update external fixes ([#32](https://github.com/adobe/helix-deploy-plugin-edge/issues/32)) ([bd54636](https://github.com/adobe/helix-deploy-plugin-edge/commit/bd5463662a970c4067faee7a01e0fb0567e3f5f8))
* update npmrc ([6f124b2](https://github.com/adobe/helix-deploy-plugin-edge/commit/6f124b2da91845bc294da13b940e91f76ba30a60))
* update npmrc ([40cfccd](https://github.com/adobe/helix-deploy-plugin-edge/commit/40cfccd1d02487a209a9a08638efdd817c2121f8))


### Features

* **fastly:** update @fastly/js-compute to version 3.34.0; switch to module mode, enable aot, HTTP cache API ([f025826](https://github.com/adobe/helix-deploy-plugin-edge/commit/f02582630bf13fcbb0df3f3d31a8347137e91eee))

## [1.0.10](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.0.9...v1.0.10) (2024-10-26)


### Bug Fixes

* **deps:** update external fixes ([1ec3809](https://github.com/adobe/helix-deploy-plugin-edge/commit/1ec3809cc8689e56125f6a245e0c0e162d2ec029))

## [1.0.9](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.0.8...v1.0.9) (2024-10-19)


### Bug Fixes

* **deps:** update external fixes ([7ca5594](https://github.com/adobe/helix-deploy-plugin-edge/commit/7ca5594b007898fac6928b2232b9cb762a67a73c))

## [1.0.8](https://github.com/adobe/helix-deploy-plugin-edge/compare/v1.0.7...v1.0.8) (2024-10-12)


### Bug Fixes

* **deps:** update dependency form-data to v4.0.1 ([ae36d8d](https://github.com/adobe/helix-deploy-plugin-edge/commit/ae36d8da208284fad31841df3e0772cf18d2b0d6))

## [1.0.7](https://github.com/adobe/helix-deploy-fastly-compute/compare/v1.0.6...v1.0.7) (2024-09-23)


### Bug Fixes

* **deps:** update dependency @adobe/fastly-native-promises to v3.0.11 ([75ee35e](https://github.com/adobe/helix-deploy-fastly-compute/commit/75ee35e16dd7fd1eb1f693fb4114c9eb1aa376c1))

## [1.0.6](https://github.com/adobe/helix-deploy-fastly-compute/compare/v1.0.5...v1.0.6) (2024-09-21)


### Bug Fixes

* **deps:** update external fixes ([3e2e394](https://github.com/adobe/helix-deploy-fastly-compute/commit/3e2e394f6e113cf32910027a9caa0feb30e00931))

## [1.0.5](https://github.com/adobe/helix-deploy-fastly-compute/compare/v1.0.4...v1.0.5) (2024-09-14)


### Bug Fixes

* **deps:** update external fixes ([16be56c](https://github.com/adobe/helix-deploy-fastly-compute/commit/16be56c805a7f51a9ef16cb5aa2160c710ea5fa0))

## [1.0.4](https://github.com/adobe/helix-deploy-fastly-compute/compare/v1.0.3...v1.0.4) (2024-09-07)


### Bug Fixes

* **deps:** update external fixes ([4b190ad](https://github.com/adobe/helix-deploy-fastly-compute/commit/4b190adbbd1e6e80a0df5d81c0659f90cb4de004))

## [1.0.3](https://github.com/adobe/helix-deploy-fastly-compute/compare/v1.0.2...v1.0.3) (2024-08-27)


### Bug Fixes

* **deps:** update external fixes ([#9](https://github.com/adobe/helix-deploy-fastly-compute/issues/9)) ([70abfa1](https://github.com/adobe/helix-deploy-fastly-compute/commit/70abfa118a87746ba0629edd595076dcd0a50ee6))

## [1.0.2](https://github.com/adobe/helix-deploy-fastly-compute/compare/v1.0.1...v1.0.2) (2024-07-27)


### Bug Fixes

* **deps:** update external fixes ([f66f131](https://github.com/adobe/helix-deploy-fastly-compute/commit/f66f131b621f083103ed45f5a7cb1cce99c350e5))

## [1.0.1](https://github.com/adobe/helix-deploy-fastly-compute/compare/v1.0.0...v1.0.1) (2024-07-13)


### Bug Fixes

* **deps:** update external fixes ([ea2e08d](https://github.com/adobe/helix-deploy-fastly-compute/commit/ea2e08d8616163a4aec0e8ef1261ba12794d2dc1))

# 1.0.0 (2024-06-28)


### Features

* implement plugin ([b3864a8](https://github.com/adobe/helix-deploy-fastly-compute/commit/b3864a8e258e212dfe3e0180914a4ee09726b071))
