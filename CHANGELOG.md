# Changelog

## [1.4.0](https://github.com/treilly94/drum-app/compare/v1.3.0...v1.4.0) (2026-12-25)


### Features

* **drum-app:** tie BPM/bars to sheet mode; bars count complete bars ([#52](https://github.com/treilly94/drum-app/issues/52)) ([54ffcfe](https://github.com/treilly94/drum-app/commit/54ffcfe28c06e8fc4764340687a43a8587860ec6))

## [1.3.0](https://github.com/treilly94/drum-app/compare/v1.2.0...v1.3.0) (2026-12-25)


### Features

* **app:** add sticking (R/L hand indicators) — toggle + colour-annotated annotations ([97a9c70](https://github.com/treilly94/drum-app/commit/97a9c704fb42dd1ef66a64e3a8a5096af3a78bbe))


### Bug Fixes

* align @mui/material with @mui/icons-material [@9](https://github.com/9).6.0 peer dependency ([feb57d5](https://github.com/treilly94/drum-app/commit/feb57d57ecdeb60ecddaede9f5745b1ea52cc75a))
* bump dev deps to clear audit vulns; migrate Settings to TS 7 / MUI v9 APIs ([00ad367](https://github.com/treilly94/drum-app/commit/00ad367dc4e7de533818f06aa1be04585290e406))

## [1.2.0](https://github.com/treilly94/drum-app/compare/v1.1.0...v1.2.0) (2026-12-25)


### Features

* **toolbar:** move sheet music/flashcards toggle from settings to toolbar ([828225f](https://github.com/treilly94/drum-app/commit/828225f6ee7830f2024a825df385be7621660eab))

## [1.1.0](https://github.com/treilly94/drum-app/compare/v1.0.2...v1.1.0) (2026-12-24)


### Features

* increase default groups from 8 to 16 ([b0d9ac3](https://github.com/treilly94/drum-app/commit/b0d9ac310d64ddf3b6e1cd9c142a94fbb66c4cfa))
* update drum app to use semiquavers (sixteenth notes) ([5018afc](https://github.com/treilly94/drum-app/commit/5018afcea220c8e114190eea07a2bb0ebe795255))

## [1.0.2](https://github.com/treilly94/drum-app/compare/v1.0.1...v1.0.2) (2026-12-24)


### Bug Fixes

* **build:** pin @vitejs/plugin-react to ^4.7.0 for vite@6 compat ([#45](https://github.com/treilly94/drum-app/issues/45)) ([b5ab028](https://github.com/treilly94/drum-app/commit/b5ab02831a4e89a504197f243056e5efae3b706f))

## [1.0.1](https://github.com/treilly94/drum-app/compare/v1.0.0...v1.0.1) (2026-12-24)


### Bug Fixes

* **ci:** exclude CHANGELOG.md from Biome lint checks ([8d3b5d1](https://github.com/treilly94/drum-app/commit/8d3b5d1ce3dcf70deafe6af2213f2b3a36cecf98))
* **ci:** switch dependabot ecosystem to bun for bun.lock support ([9d6d202](https://github.com/treilly94/drum-app/commit/9d6d202318f860fc57c3d540e7f3f23772c3a895))

## 1.0.0 (2026-12-24)


### Features

* added 4/4 to the stave ([281eea5](https://github.com/treilly94/drum-app/commit/281eea50c80c7adee3c1ce4713b0dc98f8e0bf2b)), closes [#9](https://github.com/treilly94/drum-app/issues/9)
* cymbals ([f00c613](https://github.com/treilly94/drum-app/commit/f00c613f882979e3ddf11abd29411bc81b9e807f))
* **drums:** remove cymbal kits from drum options ([8b0ade9](https://github.com/treilly94/drum-app/commit/8b0ade9818d51de96eca7ba61d165a9fb28ab7fd))
* Fixed floor Tom ([9bf9ad6](https://github.com/treilly94/drum-app/commit/9bf9ad62d4c689c24a5b8ad418d0d39199371a99)), closes [#8](https://github.com/treilly94/drum-app/issues/8)
* multi drum ([fe8b67a](https://github.com/treilly94/drum-app/commit/fe8b67a36c30f4b067d7a821fe55e58c41b27167))
* multibar ([7e90584](https://github.com/treilly94/drum-app/commit/7e90584f45d1b15d2b64bb4763717ba59e71ca49))
* preview next shape ([8382695](https://github.com/treilly94/drum-app/commit/83826959892d269eaf0f8f7b15253b0e12042428))
* settings ([013b38d](https://github.com/treilly94/drum-app/commit/013b38d52e7c5fcea5b2d0271d1ae2a597428527))
* settings values ([092e418](https://github.com/treilly94/drum-app/commit/092e418e008f9ceba655142f6b285a091328e0e7))
* shapes to a beat ([9a76c88](https://github.com/treilly94/drum-app/commit/9a76c8838919ee13822c7b2b9871cf4dbd454166))
* toolbar ([28b35b2](https://github.com/treilly94/drum-app/commit/28b35b281e9ee0e11699d183b31cb276cf8ae201))
* Vue Init ([f0749c3](https://github.com/treilly94/drum-app/commit/f0749c3a87f88d57ffda1d1c00ccde5adaf7f6f5))


### Bug Fixes

* **ci:** grant release-please and pages deploy write permissions ([9423aa0](https://github.com/treilly94/drum-app/commit/9423aa057da7bb247ee06f97fc8b6602565aed8b))
* **drums:** default to snare only; remove BPM from ABC notation ([24bc3b4](https://github.com/treilly94/drum-app/commit/24bc3b4bb3122ab6317589d6c1e4e0d5ed783425))
* **rhythms:** spell rests as ABC-native z instead of invalid r ([34ef6e9](https://github.com/treilly94/drum-app/commit/34ef6e9f1ef9ce2808696abea7d82e50a9e2d7e7))
* **sheet-music:** stretch last staff line to fill page width ([3e12cc0](https://github.com/treilly94/drum-app/commit/3e12cc0f55ccc8d9f046f85dbdcf37528aae9d98))
* **ui:** remove sheet music title; make sheet music and flashcards fill the page ([98af4ba](https://github.com/treilly94/drum-app/commit/98af4ba28f4401124d4f9e78f60ea6e1b27df08e))
