/* thecreatingco creative dock (proposal, not deployed).
   A floating dock plus a bubble App Drawer, modelled on the Hole OS dock and drawer
   (github.com/armonon/hole-os). Self-contained: one script tag, injects its own styles.
   Install later with: <script src="/creative-dock.js" defer></script> */
(() => {
  if (window.__tccDock) return;
  window.__tccDock = true;

  const L = '/assets/app-logos/';
  // Every destination comes from the live /tools/ directory and homepage (checked Dec 10, 2026).
  const APPS = [
    { id: 'suite', name: 'Momentium Suite', short: 'Suite', group: 'Places', href: '/suite/', orb: '#e4ff6b', icon: 'spark', note: 'Form, Luma, StemDeck, ScenePilot' },
    { id: 'circle', name: 'The Circle', short: 'Circle', group: 'Places', href: '/community/network', orb: '#b9f0a0', icon: 'users', note: 'Share and find your people' },
    { id: 'now', name: 'NOW Messenger', short: 'NOW', group: 'Places', href: '/products/now/', orb: '#cdb8ff', icon: 'chat', note: 'Rooms, video chat, PictoChat' },
    { id: 'hole', name: 'HOLE', short: 'HOLE', group: 'Places', href: '/products/hole/', orb: '#ffb995', icon: 'hole', note: 'Search and follow ideas' },
    { id: 'store', name: 'Momentous', short: 'Store', group: 'Places', href: 'https://momentous-store.netlify.app/', orb: '#ffe27a', icon: 'bag', note: 'Apps, goods and shops' },
    { id: 'form', name: 'Form', group: 'Design', href: 'https://form.thecreatingco.com/studio', logo: 'form', note: '3D and CAD studio' },
    { id: 'cast', name: 'Cast', group: 'Design', href: 'https://form.thecreatingco.com/studio', logo: 'cast', note: 'Inside Form, left toolbar' },
    { id: 'luma', name: 'Luma', group: 'Design', href: 'https://luma.thecreatingco.com/studio', logo: 'luma', note: 'Image editor' },
    { id: 'mockups', name: 'Mockups', group: 'Design', href: 'https://luma.thecreatingco.com/studio', logo: 'mockups', note: 'Inside Luma, ⋯ menu' },
    { id: 'glyph', name: 'Glyph Studio', short: 'Glyph', group: 'Design', href: 'https://glyph-studio-610.netlify.app/studio', logo: 'glyph-studio', note: 'Font editor' },
    { id: 'ghost', name: 'Ghost', group: 'Design', href: 'https://ghost.thecreatingco.com/', logo: 'ghost', note: 'Garment studio' },
    { id: 'autocut', name: 'AutoCut', group: 'Video', href: 'https://scenepilot.thecreatingco.com/tools/autocut/', logo: 'autocut', note: 'Cut to the beat' },
    { id: 'captions', name: 'Captions', group: 'Video', href: 'https://scenepilot.thecreatingco.com/tools/captions/', logo: 'captions', note: 'Speech to captions' },
    { id: 'board', name: 'Board', group: 'Video', href: 'https://scenepilot.thecreatingco.com/tools/board/', logo: 'board', note: 'Script to storyboard' },
    { id: 'grade', name: 'Grade', group: 'Video', href: 'https://scenepilot.thecreatingco.com/tools/grade/', logo: 'grade', note: 'Grade from a reference' },
    { id: 'stemdeck', name: 'StemDeck', group: 'Music', href: 'https://stemdeck.thecreatingco.com/studio', logo: 'stemdeck', note: 'DJ and stems studio' },
    { id: 'split', name: 'Split', group: 'Music', href: 'https://sattarimusic.com/studio/split', logo: 'split', note: 'Separate stems' },
    { id: 'keybpm', name: 'Key & BPM', short: 'Key', group: 'Music', href: 'https://sattarimusic.com/studio/keybpm', logo: 'key-bpm', note: 'Key and tempo' },
    { id: 'solfeggio', name: 'Solfeggio Retuner', short: 'Retune', group: 'Music', href: '/solfeggio-retuner/', logo: 'solfeggio-retuner', note: 'Retune to 528 or 432 Hz' },
    { id: 'vox', name: 'Vox', group: 'Music', href: 'https://sattarimusic.com/studio/vox', logo: 'vox', note: 'Vocal tune and harmony' },
    { id: 'canvas', name: 'Canvas', group: 'Music', href: 'https://sattarimusic.com/studio/canvas', logo: 'canvas', note: 'Audio-reactive visuals' },
    { id: 'pocket', name: 'Pocket', group: 'Music', href: 'https://sattarimusic.com/studio/pocket', logo: 'pocket', note: 'Beat sketchpad' },
    { id: 'press', name: 'Press', group: 'Music', href: 'https://sattarimusic.com/press', logo: 'press', note: 'Press kit builder' },
    { id: 'librarian', name: 'Librarian', group: 'Everyday', href: 'https://librarian.thecreatingco.com/', logo: 'librarian', note: 'Library and PDF reader' },
    { id: 'bounce', name: 'Bounce', group: 'Everyday', href: 'https://bounce.thecreatingco.com/browser/', logo: 'bounce', note: 'Play your own audio' },
    { id: 'locker', name: 'Locker', group: 'Everyday', href: '/locker/', logo: 'locker', note: 'Files kept in your browser' },
    { id: 'reclaim', name: 'Reclaim', group: 'Everyday', href: '/tools/', logo: 'reclaim', note: 'Mac disk cleanup, alpha' },
  ];
  const PINNED = ['form', 'luma', 'stemdeck', 'captions', 'split'];
  const PLACES = ['circle', 'now', 'hole', 'store'];
  const GROUPS = ['All', 'Places', 'Design', 'Video', 'Music', 'Everyday'];
  const RECENT_KEY = 'tcc-dock-recent';
  const byId = Object.fromEntries(APPS.map(a => [a.id, a]));

  // Simple line icons drawn for this dock (24px grid, 1.6 stroke).
  const I = {
    home: '<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="9.5" ry="4.5" transform="rotate(-25 12 12)"/>',
    grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    spark: '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6.5 6.5l3 3M14.5 14.5l3 3M17.5 6.5l-3 3M9.5 14.5l-3 3"/>',
    users: '<circle cx="9" cy="9" r="3.2"/><path d="M3.5 19c.6-3 2.8-4.6 5.5-4.6s4.9 1.6 5.5 4.6"/><circle cx="16.5" cy="8" r="2.6"/><path d="M15.5 13.6c2.4-.1 4.3 1.3 4.9 4"/>',
    chat: '<path d="M4.5 6.5A2.5 2.5 0 0 1 7 4h10a2.5 2.5 0 0 1 2.5 2.5v7A2.5 2.5 0 0 1 17 16h-6l-4.5 3.5V16a2.5 2.5 0 0 1-2-2.5z"/>',
    hole: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.3"/>',
    bag: '<path d="M5 8h14l-1 11.5H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    arrow: '<path d="M7 17 17 7M9 7h8v8"/>',
  };
  const svg = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const face = a => a.logo
    ? `<span class="cd-orb cd-logo"><img src="${L}${a.logo}.svg" alt="" width="34" height="34" loading="lazy" decoding="async"></span>`
    : `<span class="cd-orb" style="--orb:${a.orb}">${svg(a.icon)}</span>`;
  const ext = a => /^https?:/.test(a.href) && !a.href.includes('thecreatingco.com');

  const css = `
#tcc-dock,#tcc-drawer{--cd-paper:#fffefd;--cd-ink:#1f2330;--cd-muted:#6f7380;--cd-line:#e2e3e8;--cd-soft:#eef0f3;--cd-shadow:rgba(40,40,70,.16);--cd-accent:#d8ff3e;font:13px/1.35 CreatecoShell,Geist,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:var(--cd-ink);-webkit-font-smoothing:antialiased}
#tcc-dock *,#tcc-drawer *{box-sizing:border-box}
#tcc-dock button,#tcc-drawer button,#tcc-drawer input{font:inherit;color:inherit;border:0;background:none;-webkit-tap-highlight-color:transparent}
#tcc-dock a,#tcc-drawer a{color:inherit;text-decoration:none}
#tcc-dock{position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom));z-index:2147483001;transform:translate(-50%,0);transition:transform .45s cubic-bezier(.2,.9,.25,1),opacity .3s;display:flex;align-items:center;gap:4px;max-width:calc(100vw - 24px);padding:0 10px;border-radius:28px;background:color-mix(in srgb,var(--cd-paper) 88%,transparent);backdrop-filter:blur(18px) saturate(1.4);-webkit-backdrop-filter:blur(18px) saturate(1.4);border:1px solid var(--cd-line);box-shadow:0 10px 34px var(--cd-shadow)}
#tcc-dock.cd-away{transform:translate(-50%,140%);opacity:0;pointer-events:none}
.cd-track{display:flex;align-items:center;gap:4px;min-width:0;padding:9px 2px 8px}
@media (max-width:760px){.cd-track{overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;-webkit-mask-image:linear-gradient(90deg,#000 86%,transparent);mask-image:linear-gradient(90deg,#000 86%,transparent);padding-right:24px}.cd-tip{display:none}}
.cd-track::-webkit-scrollbar{display:none}
.cd-btn{position:relative;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:54px;height:58px;padding:2px 4px;border-radius:18px;cursor:pointer;transition:background .2s,transform .35s cubic-bezier(.2,1.6,.5,1)}
#tcc-dock .cd-btn:hover,#tcc-dock .cd-btn:focus-visible{transform:translateY(-4px);background:var(--cd-soft)}
.cd-btn:focus-visible{outline:2px solid var(--cd-ink);outline-offset:1px}
.cd-btn>svg{width:23px;height:23px;margin:4px 0 1px}
#tcc-dock .cd-btn[aria-expanded=true]{background:var(--cd-ink);color:var(--cd-paper)}
.cd-btn[aria-expanded=true] .cd-label{color:inherit}
.cd-label{font-size:10px;line-height:11px;color:var(--cd-muted);max-width:60px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cd-orb{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--orb,#fff);color:#1d1d1d;box-shadow:inset 0 -3px 6px rgba(0,0,0,.1),inset 0 2px 3px rgba(255,255,255,.7),0 2px 6px rgba(0,0,0,.12);flex:none}
.cd-orb svg{width:18px;height:18px}
.cd-logo{background:#fff;overflow:hidden}.cd-logo img{width:100%;height:100%;display:block;object-fit:cover}
.cd-div{flex:none;width:1px;height:30px;background:var(--cd-line);margin:0 3px}
.cd-recent::after{content:"";position:absolute;bottom:1px;left:50%;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:var(--cd-muted)}
.cd-tip{position:absolute;bottom:calc(100% + 8px);left:50%;transform:translate(-50%,4px);white-space:nowrap;background:var(--cd-ink);color:var(--cd-paper);font-size:12px;font-weight:600;padding:5px 9px;border-radius:9px;opacity:0;pointer-events:none;transition:opacity .15s,transform .15s}
.cd-btn:hover .cd-tip{opacity:1;transform:translate(-50%,0)}
#tcc-drawer{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:20px 16px calc(110px + env(safe-area-inset-bottom));background:rgba(244,243,238,.72);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);opacity:0;transition:opacity .3s}
#tcc-drawer[hidden]{display:none}
#tcc-drawer.cd-open{opacity:1}
.cd-sheet{position:relative;width:min(980px,100%);height:min(640px,100%);display:flex;flex-direction:column;border-radius:34px;background:var(--cd-paper);border:1px solid var(--cd-line);box-shadow:0 30px 80px var(--cd-shadow);overflow:hidden;transform:scale(.94) translateY(24px);transition:transform .45s cubic-bezier(.2,.9,.25,1)}
#tcc-drawer.cd-open .cd-sheet{transform:none}
.cd-head{display:flex;align-items:center;gap:10px;padding:16px 16px 10px}
.cd-search{flex:1;display:flex;align-items:center;gap:9px;height:46px;padding:0 16px;border-radius:23px;background:var(--cd-soft)}
.cd-search svg{width:18px;height:18px;color:var(--cd-muted);flex:none}
#tcc-drawer .cd-search input{flex:1;min-width:0;height:100%;font-size:16px;outline:none;box-shadow:none;border:0;background:transparent;padding:0}
.cd-search:focus-within{box-shadow:0 0 0 2px var(--cd-ink)}
#tcc-drawer .cd-search input:focus,#tcc-drawer .cd-search input:focus-visible{outline:none!important;box-shadow:none!important}
.cd-close{display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:var(--cd-soft);cursor:pointer}.cd-close svg{width:18px;height:18px}
.cd-chips{display:flex;gap:6px;padding:0 16px 10px;overflow-x:auto;scrollbar-width:none}
#tcc-drawer .cd-chips button{flex:none;min-height:36px;padding:0 14px;border-radius:18px;background:transparent;border:1px solid var(--cd-line);color:var(--cd-muted);cursor:pointer;font-weight:600}
#tcc-drawer .cd-chips button[aria-pressed=true]{background:var(--cd-ink);border-color:var(--cd-ink);color:var(--cd-paper)}
.cd-field{position:relative;flex:1;overflow:hidden;cursor:grab;touch-action:none;background:radial-gradient(circle at 50% 50%,#fff 0,#f6f6f2 70%);border-top:1px solid var(--cd-line)}
.cd-field.cd-drag{cursor:grabbing}
.cd-aura{position:absolute;left:50%;top:50%;width:70%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(216,255,62,.35),rgba(205,184,255,.18) 45%,transparent 70%);pointer-events:none}
.cd-world{position:absolute;left:50%;top:50%;width:0;height:0}
.cd-bub{position:absolute;width:96px;margin:-48px 0 0 -48px;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;transition:opacity .25s;will-change:transform}
.cd-bub .cd-orb{width:68px;height:68px;box-shadow:inset 0 -6px 12px rgba(0,0,0,.08),inset 0 3px 5px rgba(255,255,255,.8),0 8px 20px rgba(30,30,60,.16)}
.cd-bub .cd-orb svg{width:30px;height:30px}
.cd-bub b{font-size:12.5px;font-weight:650;line-height:1.15}
.cd-bub small{font-size:10.5px;color:var(--cd-muted);line-height:1.2;max-width:92px}
.cd-bub:focus-visible{outline:none}.cd-bub:focus-visible .cd-orb{outline:3px solid var(--cd-ink);outline-offset:3px}
.cd-bub.cd-dim{opacity:0;visibility:hidden;pointer-events:none}
.cd-foot{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 18px;border-top:1px solid var(--cd-line);font-size:12px;color:var(--cd-muted)}
.cd-foot a{font-weight:700;color:var(--cd-ink);display:inline-flex;align-items:center;gap:4px}.cd-foot a svg{width:14px;height:14px}
.cd-empty{position:absolute;inset:0;display:grid;place-items:center;margin:0;color:var(--cd-muted);pointer-events:none}.cd-empty[hidden]{display:none}
@media (max-width:640px){
  #tcc-dock{left:12px;right:12px;transform:none;max-width:none;padding:0 6px;bottom:calc(10px + env(safe-area-inset-bottom))}
  #tcc-dock.cd-away{transform:translateY(140%)}
  .cd-btn{min-width:50px;height:56px}.cd-tip{display:none}
  #tcc-drawer{padding:10px 10px calc(92px + env(safe-area-inset-bottom))}
  .cd-sheet{border-radius:28px;height:100%}
  .cd-bub{width:84px;margin:-42px 0 0 -42px}.cd-bub .cd-orb{width:58px;height:58px}.cd-bub small{display:none}
  .cd-foot span{display:none}
}
@media (prefers-reduced-motion:reduce){#tcc-dock,#tcc-drawer,.cd-sheet,.cd-btn,.cd-bub{transition:none!important}}
@media print{#tcc-dock,#tcc-drawer{display:none!important}}`;

  const style = document.createElement('style');
  style.id = 'tcc-dock-style';
  style.textContent = css;
  document.head.appendChild(style);

  const recent = () => { try { return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]').filter(id => byId[id] && !PINNED.includes(id) && !PLACES.includes(id)).slice(0, 3); } catch { return []; } };
  const remember = id => { try { const r = [id, ...recent().filter(x => x !== id)].slice(0, 3); localStorage.setItem(RECENT_KEY, JSON.stringify(r)); } catch { /* storage blocked */ } };
  const link = (a, cls, inner) => `<a class="${cls}" href="${a.href}" data-id="${a.id}"${ext(a) ? ' target="_blank" rel="noopener"' : ''} aria-label="${esc(a.name)}${a.note ? ', ' + esc(a.note) : ''}">${inner}</a>`;
  const dockItem = (a, extra = '') => link(a, 'cd-btn ' + extra, `${face(a)}<span class="cd-label">${esc(a.short || a.name)}</span><span class="cd-tip">${esc(a.name)}</span>`);

  /* Dock */
  const dock = document.createElement('nav');
  dock.id = 'tcc-dock';
  dock.setAttribute('aria-label', 'Apps and places');
  const renderDock = () => {
    const r = recent();
    dock.innerHTML = `<div class="cd-track">
      <a class="cd-btn" href="/" aria-label="Home">${svg('home')}<span class="cd-label">Home</span><span class="cd-tip">Home</span></a>
      <button type="button" class="cd-btn" data-drawer aria-controls="tcc-drawer" aria-expanded="false" aria-label="All apps">${svg('grid')}<span class="cd-label">All apps</span><span class="cd-tip">Every app and place</span></button>
      <span class="cd-div" aria-hidden="true"></span>
      ${PINNED.map(id => dockItem(byId[id])).join('')}
      <span class="cd-div" aria-hidden="true"></span>
      ${PLACES.map(id => dockItem(byId[id])).join('')}
      ${r.length ? '<span class="cd-div" aria-hidden="true"></span>' + r.map(id => dockItem(byId[id], 'cd-recent')).join('') : ''}
    </div>`;
  };
  renderDock();
  document.body.appendChild(dock);

  /* App Drawer: a bubble field you can drag, like the Hole OS drawer. */
  const drawer = document.createElement('div');
  drawer.id = 'tcc-drawer';
  drawer.hidden = true;
  drawer.setAttribute('role', 'dialog');
  drawer.setAttribute('aria-modal', 'true');
  drawer.setAttribute('aria-label', 'All apps');
  drawer.innerHTML = `<div class="cd-sheet">
    <div class="cd-head"><label class="cd-search">${svg('search')}<input type="search" placeholder="Where do you want to go?" aria-label="Find an app or place" autocomplete="off"></label><button type="button" class="cd-close" aria-label="Close">${svg('x')}</button></div>
    <div class="cd-chips" role="group" aria-label="Filter">${GROUPS.map((g, i) => `<button type="button" aria-pressed="${i === 0}" data-g="${g}">${g}</button>`).join('')}</div>
    <div class="cd-field"><div class="cd-aura" aria-hidden="true"></div><div class="cd-world">${APPS.map(a => link(a, 'cd-bub', `${face(a)}<b>${esc(a.name)}</b><small>${esc(a.note || '')}</small>`)).join('')}</div><p class="cd-empty" hidden>Nothing here yet. Try another word.</p></div>
    <div class="cd-foot"><span>Drag to explore · ${APPS.length - 5} apps and 5 places, free in public alpha</span><a href="/tools/">Full directory ${svg('arrow')}</a></div>
  </div>`;
  document.body.appendChild(drawer);

  const field = drawer.querySelector('.cd-field'), world = drawer.querySelector('.cd-world'), input = drawer.querySelector('input');
  const bubs = [...drawer.querySelectorAll('.cd-bub')], empty = drawer.querySelector('.cd-empty');
  let pan = { x: 0, y: 0 }, slots = [], frame = 0;

  // Hex spiral positions, nearest to the centre first.
  const hex = n => {
    const out = [[0, 0]], dirs = [[1, 0], [.5, .866], [-.5, .866], [-1, 0], [-.5, -.866], [.5, -.866]];
    for (let ring = 1; out.length < n; ring++) {
      let x = dirs[4][0] * ring, y = dirs[4][1] * ring;
      for (let d = 0; d < 6 && out.length < n; d++) for (let s = 0; s < ring && out.length < n; s++) { out.push([x, y]); x += dirs[d][0]; y += dirs[d][1]; }
    }
    return out;
  };
  const visible = () => bubs.filter(b => !b.classList.contains('cd-dim'));
  const layout = () => {
    const small = matchMedia('(max-width:640px)').matches, gap = small ? 96 : 122;
    const vis = visible(), pos = hex(vis.length);
    slots = new Map(vis.map((b, i) => [b, [pos[i][0] * gap, pos[i][1] * gap * 1.02]]));
    bubs.forEach(b => { if (!slots.has(b)) slots.set(b, [0, 0]); });
    pan = { x: 0, y: 0 }; paint();
  };
  const paint = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const R = Math.max(field.clientWidth, field.clientHeight) * .62;
      slots.forEach(([x, y], b) => {
        const px = x + pan.x, py = y + pan.y, d = Math.hypot(px, py * 1.25);
        const s = Math.max(.42, Math.min(1, 1.12 - d / R));
        b.style.transform = `translate(${px}px,${py}px) scale(${s.toFixed(3)})`;
        b.style.zIndex = String(Math.round(s * 100));
      });
    });
  };

  const filter = () => {
    const q = input.value.trim().toLowerCase(), g = drawer.querySelector('.cd-chips [aria-pressed=true]').dataset.g;
    bubs.forEach(b => { const a = byId[b.dataset.id]; const hit = (g === 'All' || a.group === g) && (!q || (a.name + ' ' + (a.note || '') + ' ' + a.group).toLowerCase().includes(q)); b.classList.toggle('cd-dim', !hit); b.tabIndex = hit ? 0 : -1; });
    empty.hidden = visible().length > 0;
    layout();
  };
  input.addEventListener('input', filter);
  drawer.querySelectorAll('.cd-chips button').forEach(c => c.addEventListener('click', () => { drawer.querySelectorAll('.cd-chips button').forEach(x => x.setAttribute('aria-pressed', x === c)); filter(); }));

  // Drag and wheel to pan the bubble field. A drag never opens a bubble.
  let drag = null, suppress = 0;
  field.addEventListener('pointerdown', e => { if (e.button) return; drag = { id: e.pointerId, x: e.clientX, y: e.clientY, px: pan.x, py: pan.y, moved: false }; });
  field.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) > 6) { drag.moved = true; field.setPointerCapture(e.pointerId); field.classList.add('cd-drag'); }
    if (drag.moved) { pan = { x: drag.px + dx, y: drag.py + dy }; paint(); }
  });
  const endDrag = () => { if (drag?.moved) suppress = performance.now() + 300; drag = null; field.classList.remove('cd-drag'); };
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => field.addEventListener(t, endDrag));
  field.addEventListener('click', e => { if (performance.now() < suppress) { e.preventDefault(); e.stopPropagation(); } }, true);
  field.addEventListener('wheel', e => { e.preventDefault(); pan = { x: pan.x - e.deltaX, y: pan.y - e.deltaY }; paint(); }, { passive: false });
  // Keyboard focus brings a bubble to the centre.
  world.addEventListener('focusin', e => { const b = e.target.closest('.cd-bub'); if (!b) return; const [x, y] = slots.get(b); pan = { x: -x, y: -y }; paint(); });

  /* Open and close */
  const toggle = () => dock.querySelector('[data-drawer]');
  let lastFocus = null;
  const open = () => {
    lastFocus = document.activeElement; drawer.hidden = false; toggle().setAttribute('aria-expanded', 'true');
    input.value = ''; drawer.querySelectorAll('.cd-chips button').forEach((x, i) => x.setAttribute('aria-pressed', i === 0)); filter();
    requestAnimationFrame(() => drawer.classList.add('cd-open'));
    if (matchMedia('(pointer:fine)').matches) input.focus({ preventScroll: true }); else drawer.querySelector('.cd-close').focus({ preventScroll: true });
    document.documentElement.style.overflow = 'hidden';
  };
  const close = () => {
    drawer.classList.remove('cd-open'); toggle().setAttribute('aria-expanded', 'false'); document.documentElement.style.overflow = '';
    setTimeout(() => { drawer.hidden = true; }, matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 280);
    (lastFocus && lastFocus.isConnected ? lastFocus : toggle()).focus({ preventScroll: true });
  };
  dock.addEventListener('click', e => { if (e.target.closest('[data-drawer]')) { drawer.hidden ? open() : close(); } });
  drawer.querySelector('.cd-close').addEventListener('click', close);
  drawer.addEventListener('click', e => { if (e.target === drawer) close(); });
  document.addEventListener('keydown', e => {
    if (drawer.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    if (e.key === 'Tab') { // keep focus inside the drawer
      const f = [...drawer.querySelectorAll('input,button,a[tabindex="0"],.cd-foot a')].filter(x => !x.closest('.cd-dim'));
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  input.addEventListener('keydown', e => { if (e.key === 'Enter') { const b = visible()[0]; if (b) b.click(); } });
  addEventListener('resize', () => { if (!drawer.hidden) layout(); });

  // Remember what people open, so it shows up in the dock as a recent app.
  document.addEventListener('click', e => { const a = e.target.closest('#tcc-dock [data-id], #tcc-drawer [data-id]'); if (a) remember(a.dataset.id); }, true);
  addEventListener('pageshow', renderDock);

  // Arrow keys move along the dock.
  dock.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    const items = [...dock.querySelectorAll('.cd-btn')], i = items.indexOf(e.target.closest('.cd-btn')); if (i < 0) return;
    const n = e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length;
    e.preventDefault(); items[n].focus(); items[n].scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });

  // Step aside over the footer and signup form so the dock never covers them.
  const avoid = document.querySelectorAll('footer, #join-launch');
  if (avoid.length && 'IntersectionObserver' in window) {
    const seen = new Set();
    const io = new IntersectionObserver(es => { es.forEach(x => x.isIntersecting ? seen.add(x.target) : seen.delete(x.target)); dock.classList.toggle('cd-away', seen.size > 0); }, { rootMargin: '0px 0px -40px 0px' });
    avoid.forEach(el => io.observe(el));
  }

  window.tccDock = { open, close };
})();
