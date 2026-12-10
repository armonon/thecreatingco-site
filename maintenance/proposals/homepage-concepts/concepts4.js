// Round 4 homepage concepts (R–U). Preview only.
// Run on https://thecreatingco.com/, then window.tccConcept4('vending' | 'transit' | 'records' | 'cards'). Reload to undo.
(() => {
  const P = [
    { id: 'suite', name: 'Momentium Suite', short: 'Suite', kind: 'Make', line: 'Shape it in Form, build its world in Luma, find its sound in StemDeck, bring it to life in ScenePilot.', href: '/suite/', img: '/assets/verified-starters/luma.jpg', hue: '#e4ff6b', code: 'A1', tracks: ['Form', 'Luma', 'StemDeck', 'ScenePilot'], type: 'Studio', power: 'Four studios, one idea' },
    { id: 'apps', name: 'Apps & tools', short: 'Tools', kind: 'Make', line: 'Captions, Split, Glyph, Reclaim and more focused tools. Free in public alpha.', href: '/tools/', img: '/assets/reclaim/mac-smart-scan.png', hue: '#9fd2ff', code: 'A2', tracks: ['Captions', 'Split', 'Glyph', 'Reclaim'], type: 'Utility', power: 'Does one job really well' },
    { id: 'circle', name: 'The Circle', short: 'Circle', kind: 'Connect', line: 'Share what you make, post tracks and links, and find people who like what you like.', href: '/community/network', img: '/start/media/circle-20261012.png', hue: '#c8f0a8', code: 'B1', tracks: ['Profiles', 'Posts', 'Music', 'Links'], type: 'Community', power: 'Finds your people' },
    { id: 'now', name: 'NOW Messenger', short: 'NOW', kind: 'Connect', line: 'Rooms for a little while or the long run, with video chat and PictoChat.', href: '/products/now/', img: '/start/media/now-20261012.png', hue: '#cdb8ff', code: 'B2', tracks: ['Rooms', 'Video chat', 'Messages', 'PictoChat'], type: 'Chat', power: 'Instant hangout' },
    { id: 'hole', name: 'HOLE', short: 'HOLE', kind: 'Explore', line: 'Search the web, follow related ideas and keep what you find in Trails.', href: '/products/hole/', img: '/start/media/hole-20261012.png', hue: '#ffb995', code: 'C1', tracks: ['Search', 'Related ideas', 'Trails', 'Discoveries'], type: 'Browser', power: 'Rabbit-hole mode' },
    { id: 'store', name: 'Momentous', short: 'Store', kind: 'Explore', line: 'Apps, digital products and independent shops. Browse the charts or list your own.', href: 'https://momentous-store.netlify.app/', img: '/start/media/store-charts.jpg', hue: '#ffe27a', code: 'C2', tracks: ['Apps', 'Digital goods', 'Shops', 'Charts'], type: 'Store', power: 'Something worth opening' },
  ];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const base = `@font-face{font-family:CreatecoShell;src:url(/assets/form-origin/geist-98bbbccb.woff2) format("woff2");font-weight:100 900;font-display:swap}
*{box-sizing:border-box}html,body{margin:0}body{font-family:CreatecoShell,Arial,sans-serif;-webkit-font-smoothing:antialiased}a{color:inherit}img{display:block;max-width:100%}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;
  const C = {};

  // R. VENDING MACHINE: products sit in glass slots; punch a code (or tap an item) and it drops into the tray.
  C.vending = {
    css: `body{background:linear-gradient(#f7d6e0,#f2b5c9);min-height:100vh;display:grid;place-items:center;padding:30px 14px;color:#1a1420}
.vm{display:grid;grid-template-columns:1fr 260px;gap:18px;width:min(1080px,100%);padding:22px;border-radius:30px;background:#ff4d6d;box-shadow:inset 0 0 0 6px #c9184a,0 30px 60px rgba(150,20,60,.35)}
.vm-top{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;color:#fff}.vm-top b{font-size:30px;letter-spacing:-.03em}.vm-top span{font-size:14px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;background:#fff;color:#c9184a;padding:6px 12px;border-radius:999px;animation:glow 1.6s infinite alternate}
@keyframes glow{to{box-shadow:0 0 18px #fff}}
.vm-glass{position:relative;background:linear-gradient(135deg,rgba(255,255,255,.85),rgba(220,240,255,.75));border-radius:18px;padding:16px;display:grid;grid-template-columns:repeat(2,1fr);gap:14px;box-shadow:inset 0 0 0 4px #c9184a;overflow:hidden}
.vm-glass::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.55) 38%,transparent 46%);pointer-events:none}
.slot{position:relative;display:grid;grid-template-columns:110px 1fr;gap:12px;align-items:center;padding:10px;border-bottom:8px solid #9aa5b1;background:rgba(255,255,255,.6);border-radius:10px 10px 0 0;cursor:pointer;font:inherit;text-align:left;border-top:0;border-left:0;border-right:0;transition:transform .3s}
.slot .im{aspect-ratio:4/3;border-radius:8px;overflow:hidden;box-shadow:0 6px 14px rgba(0,0,0,.2);border:3px solid var(--h)}.slot img{width:100%;height:100%;object-fit:cover;object-position:left top}
.slot b{display:block;font-size:17px}.slot small{display:block;font-size:13px;color:#5a5060;line-height:1.35}
.slot .code{position:absolute;right:8px;bottom:-26px;font-family:ui-monospace,Menlo,monospace;font-size:13px;font-weight:800;background:#1a1420;color:#7CFFB2;padding:2px 7px;border-radius:5px}
.slot.drop{animation:drop .7s ease-in forwards}@keyframes drop{40%{transform:translateY(-6px) rotate(-2deg)}100%{transform:translateY(420px) rotate(12deg);opacity:0}}
.vm-panel{display:flex;flex-direction:column;gap:12px}
.vm-screen{background:#1a1420;color:#7CFFB2;font-family:ui-monospace,Menlo,monospace;border-radius:12px;padding:14px;min-height:74px;font-size:15px;line-height:1.4;box-shadow:inset 0 0 0 3px #000}.vm-screen b{font-size:26px;display:block}
.vm-keys{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.vm-keys button{font:inherit;font-weight:800;font-size:18px;padding:12px 0;border:0;border-radius:10px;background:#fff;color:#1a1420;box-shadow:0 4px 0 #c9184a;cursor:pointer}.vm-keys button:active{transform:translateY(3px);box-shadow:0 1px 0 #c9184a}
.vm-coin{font-size:13px;color:#fff;text-align:center;font-weight:700;letter-spacing:.08em}
.vm-tray{grid-column:1/-1;height:120px;border-radius:16px;background:#2b2230;box-shadow:inset 0 10px 24px rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:12px;color:#d9cfe0}
.vm-tray a{display:grid;grid-template-columns:120px 1fr auto;gap:14px;align-items:center;width:100%;max-width:640px;background:#fff;color:#1a1420;border-radius:12px;padding:10px 14px;text-decoration:none;animation:land .5s cubic-bezier(.3,1.6,.5,1)}
.vm-tray a .im{aspect-ratio:16/9;border-radius:6px;overflow:hidden}.vm-tray a img{width:100%;height:100%;object-fit:cover;object-position:left top}.vm-tray a em{font-style:normal;font-weight:800;color:#c9184a;white-space:nowrap}
@keyframes land{from{transform:translateY(-60px) rotate(-6deg);opacity:0}}
@media(max-width:820px){.vm{grid-template-columns:1fr;padding:14px}.vm-glass{grid-template-columns:1fr 1fr;gap:24px 10px;padding:10px 10px 34px}.vm-keys{grid-template-columns:repeat(6,1fr)}.slot{grid-template-columns:1fr;gap:6px;padding:8px}.slot small,.vm-top span,.vm-coin{display:none}.slot b{font-size:14px}.vm-top b{font-size:22px}.vm-tray{height:auto;min-height:100px}.vm-tray a{grid-template-columns:80px 1fr}.vm-tray a em{display:none}}`,
    html: () => `<div class="vm"><div class="vm-top"><b>thecreatingco.</b><span>Free · no coins needed</span></div>
      <div class="vm-glass">${P.map((p, i) => `<button type="button" class="slot" data-i="${i}" style="--h:${p.hue}"><span class="im"><img src="${p.img}" alt=""></span><span><b>${esc(p.name)}</b><small>${esc(p.line)}</small></span><span class="code">${p.code}</span></button>`).join('')}</div>
      <div class="vm-panel"><div class="vm-screen" aria-live="polite"><b class="disp">--</b><span class="msg">Pick something. Tap it or punch its code.</span></div>
      <div class="vm-keys">${['A', 'B', 'C', '1', '2', '⌫'].map(k => `<button type="button" data-k="${k}">${k}</button>`).join('')}</div><p class="vm-coin">EVERYTHING HERE IS FREE IN PUBLIC ALPHA</p></div>
      <div class="vm-tray" aria-live="polite">Your pick drops here ↓</div></div>`,
    init: r => {
      let code = ''; const disp = r.querySelector('.disp'), msg = r.querySelector('.msg'), tray = r.querySelector('.vm-tray');
      const vend = i => {
        const p = P[i], s = r.querySelectorAll('.slot')[i]; disp.textContent = p.code; msg.textContent = 'Vending ' + p.name + '…';
        s.classList.remove('drop'); void s.offsetWidth; s.classList.add('drop');
        setTimeout(() => { tray.innerHTML = `<a href="${p.href}"><span class="im"><img src="${p.img}" alt=""></span><span><b>${esc(p.name)}</b><br><small>${esc(p.line)}</small></span><em>Open it →</em></a>`; msg.textContent = 'Enjoy! Grab another?'; s.classList.remove('drop'); }, 700);
      };
      r.querySelectorAll('.slot').forEach(s => s.onclick = () => vend(+s.dataset.i));
      r.querySelectorAll('.vm-keys button').forEach(b => b.onclick = () => {
        const k = b.dataset.k; if (k === '⌫') code = ''; else code = (/[ABC]/.test(k) ? k : code.slice(0, 1) + k).slice(0, 2);
        disp.textContent = code || '--'; const i = P.findIndex(p => p.code === code); if (i >= 0) { vend(i); code = ''; }
      });
      r._vend = vend;
    },
  };

  // S. TRANSIT MAP: three coloured lines (Create, Connect, Explore) with products as stations; all lines meet at thecreatingco.
  C.transit = {
    css: `body{background:#f4f1e8;color:#1b1b1b;min-height:100vh}
.tm{max-width:1280px;margin:0 auto;padding:26px 30px 40px}
.tm-head{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;border-bottom:6px solid #1b1b1b;padding-bottom:14px}
.tm-head h1{margin:0;font-size:clamp(34px,4.6vw,64px);letter-spacing:-.04em;line-height:.95}.tm-head p{margin:0;font-size:16px;max-width:30ch;text-align:right}
.tm-wrap{display:grid;grid-template-columns:1fr 280px;gap:24px;margin-top:22px}
.tm-map{position:relative;background:#fff;border-radius:18px;box-shadow:0 0 0 2px #1b1b1b;overflow:hidden}
.tm-map svg{display:block;width:100%;height:auto}
.tm-map .st{cursor:pointer}.tm-map .st circle{fill:#fff;stroke:#1b1b1b;stroke-width:5;transition:r .2s}.tm-map .st:hover circle,.tm-map .st.on circle{r:17}
.tm-map .st text{font:700 19px CreatecoShell,Arial,sans-serif;fill:#1b1b1b}.tm-map .st text.s{font-weight:500;font-size:14px;fill:#555}
.tm-side{display:flex;flex-direction:column;gap:14px}
.tm-legend{background:#1b1b1b;color:#fff;border-radius:16px;padding:16px}.tm-legend h3{margin:0 0 10px;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:#bbb}
.tm-legend div{display:flex;align-items:center;gap:10px;font-weight:700;margin:8px 0}.tm-legend i{width:34px;height:8px;border-radius:4px}
.tm-card{display:block;background:#fff;border-radius:16px;box-shadow:0 0 0 2px #1b1b1b;overflow:hidden;text-decoration:none}.tm-card .im{aspect-ratio:16/10;overflow:hidden;border-bottom:6px solid var(--h)}.tm-card img{width:100%;height:100%;object-fit:cover;object-position:left top}
.tm-card .t{padding:12px 14px 16px}.tm-card small{font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#666}.tm-card b{display:block;font-size:22px;margin:2px 0 4px}.tm-card p{margin:0 0 8px;font-size:14px;line-height:1.45;color:#444}.tm-card em{font-style:normal;font-weight:800}
@media(max-width:900px){.tm{padding:18px 14px 30px}.tm-head{flex-direction:column;align-items:flex-start}.tm-head p{text-align:left}.tm-wrap{grid-template-columns:1fr}.tm-legend{display:none}.tm-map .st text{font-size:24px}.tm-map .st text.s{display:none}}`,
    html: () => {
      const lines = { Make: '#2bb24c', Connect: '#7b3fe4', Explore: '#ff6a13' };
      const st = [[150, 140], [350, 140], [650, 520], [850, 520], [350, 520], [150, 520]];
      const hub = [500, 330];
      return `<main class="tm"><div class="tm-head"><h1>thecreatingco<br>network map</h1><p>Three lines, six stops. Every line starts at our place. Tap a stop to see where it goes.</p></div>
      <div class="tm-wrap"><div class="tm-map"><svg viewBox="0 0 1000 660" role="group" aria-label="Map of thecreatingco">
        <path d="M150 140 H350 L500 290 V330" stroke="${lines.Make}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M500 330 V370 L650 520 H850" stroke="${lines.Connect}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M512 330 V380 L362 520 H150" stroke="${lines.Explore}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <g><rect x="${hub[0] - 90}" y="${hub[1] - 32}" width="180" height="64" rx="32" fill="#1b1b1b"/><text x="${hub[0]}" y="${hub[1] + 7}" text-anchor="middle" font-family="CreatecoShell,Arial" font-weight="800" font-size="20" fill="#fff">thecreatingco.</text></g>
        ${P.map((p, i) => { const [x, y] = st[i]; const up = y < 300; return `<g class="st" data-i="${i}" tabindex="0" role="button" aria-label="${esc(p.name)}"><circle cx="${x}" cy="${y}" r="13"/><text x="${x}" y="${up ? y - 46 : y + 46}" text-anchor="middle">${esc(p.name)}</text><text class="s" x="${x}" y="${up ? y - 26 : y + 66}" text-anchor="middle">${p.kind} line</text></g>`; }).join('')}
      </svg></div>
      <div class="tm-side"><div class="tm-legend"><h3>Lines</h3>${Object.entries(lines).map(([k, c]) => `<div><i style="background:${c}"></i>${k}</div>`).join('')}</div><a class="tm-card" href="#" aria-live="polite"><div class="im"><img alt=""></div><div class="t"><small></small><b></b><p></p><em>Get off here →</em></div></a></div></div></main>`;
    },
    init: r => {
      const lines = { Make: '#2bb24c', Connect: '#7b3fe4', Explore: '#ff6a13' }; const card = r.querySelector('.tm-card');
      const show = i => { const p = P[i]; card.href = p.href; card.style.setProperty('--h', lines[p.kind]); card.querySelector('img').src = p.img; card.querySelector('small').textContent = p.kind + ' line · stop ' + (i + 1); card.querySelector('b').textContent = p.name; card.querySelector('p').textContent = p.line; r.querySelectorAll('.st').forEach((g, j) => g.classList.toggle('on', j === i)); };
      r.querySelectorAll('.st').forEach(g => { g.onclick = () => show(+g.dataset.i); g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { show(+g.dataset.i); e.preventDefault(); } }; });
      show(0); r._show = show;
    },
  };

  // T. RECORD SHELF: every product is an album. Pick one and the record slides out with its "tracklist".
  C.records = {
    css: `body{background:#1c1714;color:#f3eadf;min-height:100vh}
.rs{max-width:1240px;margin:0 auto;padding:28px 28px 50px}
.rs-top{display:flex;justify-content:space-between;align-items:baseline}.rs-top b{font-size:24px;letter-spacing:-.02em}.rs-top span{font-size:14px;color:#b9a898}
.rs-now{display:grid;grid-template-columns:auto 1fr;gap:40px;align-items:center;margin:34px 0 40px}
.rs-disc{position:relative;width:min(420px,36vw);aspect-ratio:1;margin-right:calc(min(420px,36vw)*.46)}
.rs-sleeve{position:absolute;inset:0;z-index:2;border-radius:6px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.6)}.rs-sleeve img{width:100%;height:100%;object-fit:cover;object-position:left top}
.rs-sleeve::after{content:"";position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,.18),transparent 40%)}
.rs-vinyl{position:absolute;inset:4%;border-radius:50%;background:repeating-radial-gradient(circle,#111 0 2px,#1f1f1f 2px 4px);box-shadow:0 20px 40px rgba(0,0,0,.6);transition:translate .8s cubic-bezier(.3,1.2,.4,1);animation:spin 4s linear infinite}
.rs-vinyl::after{content:"";position:absolute;inset:34%;border-radius:50%;background:var(--h);box-shadow:inset 0 0 0 10px rgba(0,0,0,.15)}
.rs-disc.out .rs-vinyl{translate:52% 0}
@keyframes spin{to{rotate:360deg}}
.rs-info small{font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:#b9a898}.rs-info h1{margin:6px 0 10px;font-size:clamp(36px,5vw,68px);letter-spacing:-.04em;line-height:.95}.rs-info p{font-size:18px;line-height:1.5;color:#d8cbbd;max-width:40ch;margin:0 0 18px}
.rs-info ol{margin:0 0 22px;padding:0;list-style:none;counter-reset:t;max-width:420px}.rs-info li{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #3a302a;counter-increment:t;font-size:16px}.rs-info li::before{content:"A" counter(t);color:#b9a898;margin-right:12px;font-family:ui-monospace,monospace}.rs-info li span{flex:1}
.rs-info a{display:inline-block;padding:14px 22px;border-radius:999px;background:var(--h);color:#1c1714;font-weight:800;text-decoration:none}
.rs-shelf{display:flex;gap:10px;align-items:flex-end;padding:0 10px 14px;border-bottom:14px solid #6b4a32;box-shadow:0 10px 0 #3d2a1c;overflow-x:auto}
.rs-shelf button{flex:0 0 150px;height:150px;padding:0;border:0;border-radius:4px;overflow:hidden;cursor:pointer;transition:transform .25s;box-shadow:0 10px 20px rgba(0,0,0,.5);position:relative}
.rs-shelf button img{width:100%;height:100%;object-fit:cover;object-position:left top}.rs-shelf button span{position:absolute;left:0;right:0;bottom:0;padding:6px 8px;background:rgba(0,0,0,.65);color:#fff;font:700 13px CreatecoShell,Arial;text-align:left}
.rs-shelf button:hover{transform:translateY(-10px) rotate(-2deg)}.rs-shelf button[aria-pressed=true]{transform:translateY(-22px);outline:4px solid var(--h)}
@media(max-width:820px){.rs{padding:18px 16px 40px}.rs-now{grid-template-columns:1fr;gap:20px;margin:20px 0 30px}.rs-disc{width:66vw;margin-right:0}.rs-disc.out .rs-vinyl{translate:28% 0}.rs-shelf button{flex-basis:96px;height:96px}.rs-top span{display:none}.rs{display:flex;flex-direction:column}.rs-now{display:contents}.rs-disc{order:1;margin:18px 0 26px}.rs-shelf{order:2;margin-bottom:24px;padding-top:24px}.rs-info{order:3}}`,
    html: () => `<main class="rs"><div class="rs-top"><b>thecreatingco.</b><span>Now spinning · pick a record from the shelf</span></div>
      <section class="rs-now" aria-live="polite"><div class="rs-disc"><div class="rs-vinyl"></div><div class="rs-sleeve"><img alt=""></div></div>
      <div class="rs-info"><small></small><h1></h1><p></p><ol></ol><a href="#">Play it →</a></div></section>
      <div class="rs-shelf" role="group" aria-label="Choose a product">${P.map((p, i) => `<button type="button" data-i="${i}" style="--h:${p.hue}"><img src="${p.img}" alt=""><span>${esc(p.name)}</span></button>`).join('')}</div></main>`,
    init: r => {
      const disc = r.querySelector('.rs-disc'), now = r.querySelector('.rs-now');
      const play = i => {
        const p = P[i]; now.style.setProperty('--h', p.hue); disc.classList.remove('out');
        setTimeout(() => {
          r.querySelector('.rs-sleeve img').src = p.img; r.querySelector('.rs-info small').textContent = 'thecreatingco · ' + p.kind + ' side';
          r.querySelector('.rs-info h1').textContent = p.name; r.querySelector('.rs-info p').textContent = p.line;
          r.querySelector('.rs-info ol').innerHTML = p.tracks.map(t => `<li><span>${esc(t)}</span></li>`).join(''); r.querySelector('.rs-info a').href = p.href;
          disc.classList.add('out');
        }, 250);
        r.querySelectorAll('.rs-shelf button').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
      };
      r.querySelectorAll('.rs-shelf button').forEach(b => b.onclick = () => play(+b.dataset.i));
      play(0); r._play = play;
    },
  };

  // U. HOLO CARDS: each product is a collectible trading card that tilts and shimmers under your pointer.
  C.cards = {
    css: `body{background:radial-gradient(1000px 600px at 50% 0%,#2a1f5c,#0b0820 70%);color:#fff;min-height:100vh;overflow-x:hidden}
.hc{max-width:1280px;margin:0 auto;padding:28px 28px 60px;text-align:center}
.hc-top{display:flex;justify-content:space-between;text-align:left}.hc-top b{font-size:22px}.hc-top span{font-size:14px;color:#b8b0e6}
.hc h1{font-size:clamp(36px,5.6vw,80px);letter-spacing:-.045em;line-height:.95;margin:30px 0 8px}.hc h1 span{background:linear-gradient(90deg,#ff7ad9,#ffe27a,#7af0ff,#b18cff);-webkit-background-clip:text;background-clip:text;color:transparent}
.hc > p{color:#b8b0e6;font-size:18px;margin:0 0 40px}
.hc-deck{display:flex;justify-content:center;flex-wrap:wrap;gap:20px;perspective:1000px}
.card{--rx:0deg;--ry:0deg;--mx:50%;--my:50%;position:relative;width:184px;aspect-ratio:5/8;border-radius:16px;padding:10px;text-decoration:none;color:#1a1530;background:linear-gradient(160deg,#fff,var(--h));transform:rotateX(var(--rx)) rotateY(var(--ry));transform-style:preserve-3d;transition:transform .15s ease-out,box-shadow .2s;box-shadow:0 20px 40px rgba(0,0,0,.5);text-align:left;display:flex;flex-direction:column}
.card:hover{box-shadow:0 30px 60px rgba(0,0,0,.6),0 0 40px color-mix(in srgb,var(--h) 60%,transparent)}
.card::after{content:"";position:absolute;inset:0;border-radius:16px;pointer-events:none;mix-blend-mode:color-dodge;opacity:.55;background:radial-gradient(circle at var(--mx) var(--my),rgba(255,255,255,.8),transparent 40%),linear-gradient(115deg,transparent 20%,#ff7ad9 35%,#7af0ff 50%,#ffe27a 65%,transparent 80%);background-size:100% 100%,250% 250%;background-position:center,var(--mx) var(--my)}
.card .hd{display:flex;justify-content:space-between;align-items:baseline;font-weight:800;font-size:15px;padding:2px 4px 6px}.card .hd i{font-style:normal;font-size:11px;letter-spacing:.1em;text-transform:uppercase;background:#1a1530;color:var(--h);padding:2px 6px;border-radius:4px}
.card .art{aspect-ratio:4/3;border-radius:8px;overflow:hidden;box-shadow:inset 0 0 0 3px #1a1530}.card img{width:100%;height:100%;object-fit:cover;object-position:left top}
.card .pw{margin:8px 4px 4px;font-size:13px;font-weight:800}.card .tx{margin:0 4px;font-size:12px;line-height:1.4;color:#3b3355;flex:1}
.card .ft{display:flex;justify-content:space-between;font-size:10px;font-weight:700;letter-spacing:.08em;color:#3b3355;padding:6px 4px 0;border-top:1px solid rgba(26,21,48,.2)}
@media(max-width:700px){.hc{padding:18px 14px 40px}.hc-deck{gap:16px}.card{width:calc(50% - 8px);aspect-ratio:auto}.card .tx{display:none}.hc-top span{display:none}}`,
    html: () => `<main class="hc"><div class="hc-top"><b>thecreatingco.</b><span>Series 1 · public alpha</span></div>
      <h1>Collect <span>the whole set.</span></h1><p>Six cards. Every one is free. Tilt them, then open the one you want.</p>
      <div class="hc-deck">${P.map((p, i) => `<a class="card" href="${p.href}" style="--h:${p.hue}"><span class="hd">${esc(p.name)}<i>${p.type}</i></span><span class="art"><img src="${p.img}" alt=""></span><span class="pw">★ ${esc(p.power)}</span><span class="tx">${esc(p.line)}</span><span class="ft"><span>TC-${String(i + 1).padStart(3, '0')}</span><span>${p.kind.toUpperCase()}</span></span></a>`).join('')}</div></main>`,
    init: r => {
      r.querySelectorAll('.card').forEach(c => {
        c.addEventListener('pointermove', e => { const b = c.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height; c.style.setProperty('--ry', (x - .5) * 22 + 'deg'); c.style.setProperty('--rx', (.5 - y) * 22 + 'deg'); c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%'); });
        c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
      });
    },
  };

  window.tccConcept4 = name => {
    const c = C[name];
    document.querySelectorAll('link[rel=stylesheet],style').forEach(s => { if (s.id === 'tcc-concept') return; s.disabled = true; if (s.sheet) s.sheet.disabled = true; });
    let st = document.getElementById('tcc-concept'); if (!st) { st = document.createElement('style'); st.id = 'tcc-concept'; document.head.appendChild(st); }
    st.disabled = false; st.textContent = base + c.css;
    document.body.className = ''; document.body.removeAttribute('style');
    document.body.innerHTML = c.html();
    if (c.init) c.init(document.body);
    scrollTo(0, 0);
    return name;
  };
})();
