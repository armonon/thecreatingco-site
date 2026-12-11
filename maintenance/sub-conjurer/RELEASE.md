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
- The surgical draft was `6b1ba032dc6e4c4a9ac23f52`; Netlify's publish restore produced current live deploy `6b1ba11f0e283dfbb2b3119b`.
- Only `/tools/index.html` changed; the full live manifest and both production functions were preserved.
