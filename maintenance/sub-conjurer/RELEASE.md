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
