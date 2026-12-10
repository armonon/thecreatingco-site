# Creative dock (proposal, preview only)

A floating dock and App Drawer for thecreatingco.com, based on homepage concept H
(creative desktop) and modelled on the Hole OS dock and App Drawer
(github.com/armonon/hole-os, `src/hole-fluid-os.html`).

Nothing here is deployed. This folder is outside the published tree, and the
repository is an older mirror of the live site (see the root AGENTS.md).

## What it does

- **Dock:** a frosted pill at the bottom of the screen. Home, All apps, five pinned
  apps (Form, Luma, StemDeck, Captions, Split) and four places (The Circle, NOW,
  HOLE, Momentous), each with a label under it, a hover lift and a tooltip, like Hole OS.
- **Recents:** apps opened from the drawer are remembered in this browser
  (localStorage, max 3) and appear at the end of the dock with a small dot.
- **App Drawer:** a bubble field with all 22 apps and 5 places from the live /tools/
  directory. Drag or scroll to explore; bubbles grow near the centre. Search
  ("Where do you want to go?") and filters: Places, Design, Video, Music, Everyday.
  Enter opens the first match. Escape closes, focus stays inside while open.
- **Gets out of the way:** slides away over the footer and `#join-launch` signup,
  scrolls sideways on phones, respects reduced motion, hidden when printing.
- **Keyboard:** arrow keys, Home and End move along the dock.

## Try it

Open https://thecreatingco.com/, paste `creative-dock.js` into the browser console.
`tccDock.open()` and `tccDock.close()` control the drawer.

## Install later (after owner approval)

1. Reconcile the live homepage source first (`maintenance/scripts/audit-live-source.py`).
2. Copy `creative-dock.js` to the site root and add
   `<script src="/creative-dock.js" defer></script>` before `</body>` on the pages that should have it.
3. Check destinations are still current (Reclaim links to /tools/ because its
   only direct link is a .dmg download), then deploy through the normal manual
   Netlify process.

## Screenshots

`screenshots/1-dock-desktop.jpg`, `2-app-drawer-desktop.jpg`, `3-app-drawer-search.jpg`,
`4-dock-phone.jpg`, `5-app-drawer-phone.jpg`, all taken on the live homepage with the
script injected.
