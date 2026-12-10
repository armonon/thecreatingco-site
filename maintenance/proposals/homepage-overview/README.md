# Homepage overview preview (proposal, not published)

Goal: let a first-time visitor see everything thecreatingco offers within one scroll.

What it changes on the live homepage (https://thecreatingco.com/):

1. **Overview tiles** right under the hero and "What's new" strip: six tiles
   (Momentium Suite, Apps & tools, The Circle, NOW Messenger, HOLE, Momentous),
   each with a plain name, one line and one link. 3 columns on desktop, 2 on
   tablet, compact single rows on phones.
2. **Plain labels** under each poetic section eyebrow, e.g. "NOW MESSENGER" gets
   "Group chat, video rooms and PictoChat" so the headline no longer has to
   explain the product.

Why it is an overlay: this GitHub mirror is older than the live site (the live
homepage loads files such as `/start/updates.css` and `/audit-remediation.css`
that are not in the repo), and AGENTS.md forbids treating CDN HTML as source.
So nothing in the deployable tree changes here. `overview.js` + `overview.css`
were injected into the live page in a local browser only, to take the
screenshots in `screenshots/`.

To ship it: reconcile the live homepage source first (see README.md, the
`audit-live-source.py` step), then move the tile markup into the homepage HTML
and the CSS into a stylesheet. Copy for each tile and label is a first draft.

## More style directions (Dec 10)

`variants.js` adds `window.tccOverview(name)` with four more looks for the same
six offerings. Run it on the live homepage in a browser, then call one of:

- `bento`: big Momentium Suite tile with a screenshot, colour-coded tiles for the rest
- `index`: editorial numbered list ("Make, connect and discover in one place")
- `rail`: dark band of screenshot cards you swipe through, with Create / Connect / Discover / Shop filter chips
- `navbar`: lightest option, one "Jump to" row of coloured pills

Screenshots: `screenshots/0-all-styles-desktop.jpg` (side by side) and 6–9 / 6b–9b (desktop / phone).
