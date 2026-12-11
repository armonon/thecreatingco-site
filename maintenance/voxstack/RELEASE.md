# VOXSTACK 0.9.0 on thecreatingco.com

- Published 2026-12-10 as Netlify deploy `6b1b06a10fecee074a39df66`, approved by the owner.
- Previous deploy: `6b1b041fb0c19d99d3f72a14`.
- Changed: `/tools/index.html`. Added: the DMG, its checksum, the icon and the screenshot.
- Later releases must build on the current live manifest, or they will remove this listing.
- Roll back, only while this deploy is still the live one:
  `python3 -I maintenance/voxstack/deploy.py publish 6b1b06a10fecee074a39df66 6b1b041fb0c19d99d3f72a14`

## Feedback form option

- Published as Netlify deploy `6b1b7d8b6d1a4a54b67a84c4`, approved by the owner. Previous deploy: `6b1b06a10fecee074a39df66`.
- Changed only `/testing/index.html`: a "VOXSTACK (Mac plugin)" product option. `/testing/?product=voxstack#feedback` selects it.
- This is now the live deploy, so the rollback command above no longer applies. To undo only this change:
  `python3 -I maintenance/voxstack/deploy.py publish 6b1b7d8b6d1a4a54b67a84c4 6b1b06a10fecee074a39df66`
