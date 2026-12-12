# Sub Conjurer 0.1.1 on thecreatingco.com

- Published 2026-12-10 as Netlify deploy `6b1b9af706580f2b5931342d` with the owner's instruction to finish and publish the plugin page.
- Previous deploy: `6b1b8c155df4afae788b9338`.
- Changed: `/tools/index.html` and `/testing/index.html`.
- Added: the signed and notarized universal DMG, SHA-256 checksum, product icon, and plugin screenshot.
- The release preserves all 2,388 live files and both production function digests.
- Roll back only while this deploy is still live:
  `python3 -I maintenance/sub-conjurer/deploy.py publish 6b1b9af706580f2b5931342d 6b1b8c155df4afae788b9338`

## Main Music group update

- Published 2026-12-10 from baseline deploy `6b1b9fe09c48ce2a41eaee5b`.
- Added Sub Conjurer to the main Music group and increased the group label from 8 to 9 entries.
- The card links directly to the notarized Mac DMG and to the existing Sub Conjurer details section.
- The first surgical draft was `6b1ba032dc6e4c4a9ac23f52`; Netlify's publish restore produced deploy `6b1ba11f0e283dfbb2b3119b`.
- The final interactive-catalog deploy is `6b1ba3b9c5112dbc54d3643e`, based on `6b1ba2feee9130faa314bb41`.
- Final changed files: `/tools/index.html`, `/suite/v1/apps.json`, and `/suite/v1/suite.js`. The catalog and JavaScript fallback both include Sub Conjurer, and the Tools page uses versioned Suite asset URLs so existing caches refresh.
- The full live manifest and both production functions were preserved.

## Dedicated Music page

- Published 2026-12-10 as deploy `6b1ba9f05151065c6e306467`, based on `6b1ba74ebde806ff205bd209`.
- Added Sub Conjurer as slot D1 on `/music/`, including its plugin screenshot, beta status, version and compatibility details, notarized DMG download, and install-notes link.
- Added the D keypad control and extended vending-machine code handling through D2.
- Changed only `/music/index.html` and `/music/music.js`; the full live manifest and both production functions were preserved.

## Sub Conjurer 0.1.2

- Published 2026-12-11 as Netlify deploy `6b1c4ff58ed6fbd5e929dab6`, based on `6b1c18642d32e4d305df26a0`.
- Updated slot D1 on `/music/`, the Tools download section, and the Suite catalog and fallback.
- The live DMG matched the local notarized universal installer. SHA-256 `ada65246c36347b3c819111acb6a6a2512d9b85b19ef8272716ee3bb8ddc63a3`.
- The synthetic drum regression, Apple AU validation, and VST3 pluginval strictness 5 passed on source revision `2470fb8`.

## Sub Conjurer 0.1.4

- Published Enhance to Music slot D1, Tools, and the Suite catalog in deploy `6b1c9775fa3f159193d4e5cc`, based on `6b1c8eb81377853603d9d70f`.
- Built from `b463703` on top of the existing 0.1.3 drum and automatic-note release. The functional contract and strictness 5 AU and VST3 checks passed.
- Verified the downloaded DMG against the notarized installer. SHA-256 `fcb961da401983a9fed7c84f262293ac1d92aa4d1a26ce77bde144ab8d3e59e5`.

## Sub Conjurer 0.1.5

- Published Punch to Music slot D1, Tools, and the Suite catalog in deploy `6b1cd5f2edcaf4ce51549fe2`.
- Source revision `37ab3d0` passed the transient regression and strictness 5 AU and VST3 validation.
- Verified the live DMG against the notarized installer. SHA-256 `d948f49127fd709725dca1eb96f0189334bddd17f690bee49c0e7f29cc4af237`.
