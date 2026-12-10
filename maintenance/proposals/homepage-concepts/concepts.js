// Four whole-homepage concepts for thecreatingco. Preview only.
// Run on https://thecreatingco.com/ (so images load from the site), then call
// window.tccConcept('paths' | 'map' | 'desktop' | 'magazine'). Reload the page to undo.
(() => {
  const P = [
    { id: 'suite', name: 'Momentium Suite', kind: 'make', tag: 'Four creative studios', line: 'Shape it in Form, build its world in Luma, find its sound in StemDeck, bring it to life in ScenePilot.', href: '/suite/', img: '/assets/verified-starters/luma.jpg', logo: '/assets/app-logos/form.svg', hue: '#e4ff6b' },
    { id: 'apps', name: 'Apps & tools', kind: 'make', tag: 'Small tools, Mac apps', line: 'Captions, Split, Glyph, Reclaim and more focused tools. Free in public alpha.', href: '/tools/', img: '/assets/reclaim/mac-smart-scan.png', logo: '/assets/app-logos/captions.svg', hue: '#9fd2ff' },
    { id: 'circle', name: 'The Circle', kind: 'talk', tag: 'Community', line: 'Share what you make, post tracks and links, and find people who like what you like.', href: '/community/network', img: '/start/media/circle-20261012.png', logo: null, hue: '#c8f0a8' },
    { id: 'now', name: 'NOW Messenger', kind: 'talk', tag: 'Group chat', line: 'Rooms for a little while or the long run, with video chat and PictoChat.', href: '/products/now/', img: '/start/media/now-20261012.png', logo: null, hue: '#cdb8ff' },
    { id: 'hole', name: 'HOLE', kind: 'explore', tag: 'Curious browser', line: 'Search the web, follow related ideas and keep what you find in Trails.', href: '/products/hole/', img: '/start/media/hole-20261012.png', logo: null, hue: '#ffb995' },
    { id: 'store', name: 'Momentous', kind: 'explore', tag: 'The store', line: 'Apps, digital products and independent shops. Browse the charts or list your own.', href: 'https://momentous-store.netlify.app/', img: '/start/media/store-charts.jpg', logo: null, hue: '#ffe27a' },
  ];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const mono = p => p.logo ? `<img src="${p.logo}" alt="">` : `<span>${esc(p.name[0])}</span>`;
  const base = `@font-face{font-family:CreatecoShell;src:url(/assets/form-origin/geist-98bbbccb.woff2) format("woff2");font-weight:100 900;font-display:swap}
*{box-sizing:border-box}html,body{margin:0}body{font-family:CreatecoShell,Arial,sans-serif;-webkit-font-smoothing:antialiased}a{color:inherit}img{display:block;max-width:100%}
.skip{position:absolute;left:-999px}.mini-nav{display:flex;align-items:center;justify-content:space-between;padding:20px 32px}.mini-nav b{font-size:22px;letter-spacing:-.02em}.mini-nav nav{display:flex;gap:22px;font-size:15px}.mini-nav nav a{text-decoration:none;opacity:.8}
@media(max-width:640px){.mini-nav{padding:16px 18px}.mini-nav nav{display:none}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;
  const nav = (dot = '#5136b4') => `<header class="mini-nav"><b>thecreatingco<span style="color:${dot}">.</span></b><nav><a href="/tools/">Tools</a><a href="/learn/">Learn</a><a href="/community/network">Community</a><a href="/about/">About</a></nav></header>`;

  const C = {};

  // 1. PICK A PATH: the page asks what you're in the mood for, then shows only what fits.
  C.paths = {
    css: `body{background:#f6f3ea;color:#16131f}
.pa{max-width:1240px;margin:0 auto;padding:40px 32px 80px}
.pa h1{font-size:clamp(40px,6.4vw,92px);line-height:.95;letter-spacing:-.045em;margin:10px 0 36px;max-width:12ch}
.pa h1 em{font-style:normal;color:#5136b4}
.pa-picks{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:28px}
.pa-picks button{font:inherit;text-align:left;cursor:pointer;border:2px solid #16131f;background:transparent;border-radius:999px;padding:18px 26px;font-size:clamp(18px,2vw,26px);font-weight:650;display:flex;justify-content:space-between;align-items:center;transition:background .2s,color .2s}
.pa-picks button[aria-pressed=true]{background:#16131f;color:#f6f3ea}.pa-picks button:hover{background:#e4ff6b}.pa-picks button[aria-pressed=true]:hover{background:#16131f}
.pa-picks small{font-size:14px;font-weight:500;opacity:.7}
.pa-out{display:grid;grid-template-columns:1fr 1fr;gap:16px;min-height:420px}
.pa-card{position:relative;border-radius:28px;overflow:hidden;background:var(--h);display:grid;grid-template-rows:auto 1fr;text-decoration:none;animation:rise .45s both}
.pa-card:nth-child(2){animation-delay:.08s}
.pa-card .shot{margin:22px 22px 0;border-radius:16px 16px 0 0;overflow:hidden;height:250px;box-shadow:0 12px 40px rgba(0,0,0,.15)}.pa-card .shot img{width:100%;height:100%;object-fit:cover;object-position:left top}
.pa-card .tx{padding:22px 26px 26px;background:#fff}.pa-card h2{margin:0 0 6px;font-size:30px;letter-spacing:-.02em}.pa-card p{margin:0 0 14px;font-size:17px;line-height:1.45;color:#46415a}.pa-card .go{font-weight:650;color:#5136b4}
.pa-also{margin-top:28px;font-size:16px;color:#5d5874}.pa-also a{font-weight:600;color:#16131f;margin-left:10px}
@keyframes rise{from{opacity:0;transform:translateY(18px)}}
@media(max-width:820px){.pa{padding:24px 18px 60px}.pa-picks{grid-template-columns:1fr}.pa-picks button{padding:14px 20px}.pa-out{grid-template-columns:1fr}.pa-card .shot{height:180px;margin:16px 16px 0}.pa-card h2{font-size:24px}.pa-card p{font-size:15px}}`,
    html: () => `${nav()}<main class="pa"><p style="font-weight:650;color:#5136b4;margin:0">Creative tools, community and curiosity</p>
      <h1>What are you in the mood <em>for?</em></h1>
      <div class="pa-picks" role="group" aria-label="Choose what you want to do">
        <button type="button" data-k="make" aria-pressed="true">Make something <small>2 places</small></button>
        <button type="button" data-k="talk" aria-pressed="false">Find my people <small>2 places</small></button>
        <button type="button" data-k="explore" aria-pressed="false">Go exploring <small>2 places</small></button>
      </div>
      <div class="pa-out" aria-live="polite"></div>
      <p class="pa-also">Or see it all at once: ${P.map(p => `<a href="${p.href}">${esc(p.name)}</a>`).join('')}</p></main>`,
    init: root => {
      const out = root.querySelector('.pa-out');
      const show = k => { out.innerHTML = P.filter(p => p.kind === k).map(p => `<a class="pa-card" href="${p.href}" style="--h:${p.hue}"><div class="shot"><img src="${p.img}" alt=""></div><div class="tx"><h2>${esc(p.name)}</h2><p>${esc(p.line)}</p><span class="go">Open ${esc(p.name)} →</span></div></a>`).join(''); };
      root.querySelectorAll('.pa-picks button').forEach(b => b.onclick = () => { root.querySelectorAll('.pa-picks button').forEach(x => x.setAttribute('aria-pressed', x === b)); show(b.dataset.k); });
      show('make');
    },
  };

  // 2. ECOSYSTEM MAP: everything shown as one connected system around a centre.
  C.map = {
    css: `body{background:radial-gradient(1200px 700px at 60% 45%,#2a2161,#0d0b1d 70%);color:#f3f0ff;min-height:100vh}
.mp{display:grid;grid-template-columns:minmax(300px,0.8fr) 1.4fr;align-items:center;gap:20px;max-width:1320px;margin:0 auto;padding:10px 32px 60px;min-height:calc(100vh - 80px)}
.mp h1{font-size:clamp(40px,5vw,74px);line-height:.98;letter-spacing:-.04em;margin:0 0 18px}.mp h1 span{color:#e4ff6b}
.mp-intro p{font-size:18px;line-height:1.5;color:#bdb6e0;max-width:30ch}.mp-intro a{display:inline-block;margin-top:14px;padding:14px 22px;border-radius:999px;background:#e4ff6b;color:#0d0b1d;font-weight:700;text-decoration:none}
.mp-stage{position:relative;aspect-ratio:1/1;width:min(100%,640px);margin:0 auto}
.mp-stage svg{position:absolute;inset:0;width:100%;height:100%}
.mp-stage circle.ring{fill:none;stroke:rgba(255,255,255,.12);stroke-dasharray:4 8}
.mp-core{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:150px;height:150px;border-radius:50%;background:#f3f0ff;color:#0d0b1d;display:grid;place-items:center;text-align:center;font-weight:800;font-size:18px;box-shadow:0 0 0 14px rgba(243,240,255,.08),0 0 80px rgba(228,255,107,.35)}
.mp-node{position:absolute;transform:translate(-50%,-50%);width:180px;text-decoration:none;text-align:center;transition:transform .25s}
.mp-node:hover{transform:translate(-50%,-50%) scale(1.06)}
.mp-node .th{display:block;width:120px;height:84px;margin:0 auto 10px;border-radius:16px;overflow:hidden;border:3px solid var(--h);box-shadow:0 10px 30px rgba(0,0,0,.4)}.mp-node .th img{width:100%;height:100%;object-fit:cover;object-position:left top}
.mp-node b{display:block;font-size:18px}.mp-node small{display:block;font-size:14px;color:var(--h);margin-top:2px}
.mp-node p{margin:6px 0 0;font-size:13px;line-height:1.4;color:#bdb6e0;opacity:0;transition:opacity .2s}.mp-node:hover p,.mp-node:focus p{opacity:1}
@media(max-width:900px){.mp{grid-template-columns:1fr;padding:10px 18px 40px}.mp-stage{aspect-ratio:auto;max-height:none}.mp-stage svg,.mp-core{display:none}
.mp-list{position:relative;padding-left:26px;border-left:2px dashed rgba(255,255,255,.2)}.mp-node{position:relative;left:auto!important;top:auto!important;transform:none!important;width:auto;display:grid;grid-template-columns:96px 1fr;gap:4px 14px;text-align:left;margin:0 0 18px}.mp-node .th{width:96px;height:68px;margin:0;grid-row:span 3}.mp-node p{opacity:1;margin:2px 0 0}}`,
    html: () => `${nav('#e4ff6b')}<main class="mp"><div class="mp-intro"><h1>Everything we make, <span>on one map.</span></h1><p>Make things with our studios and tools, share them with people who get it, and wander the web when you need ideas.</p><a href="/tools/">Start with the tools</a></div>
      <div class="mp-stage"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="ring" cx="50" cy="50" r="38"/>${P.map((p, i) => { const a = -Math.PI / 2 + i * Math.PI / 3; return `<line x1="50" y1="50" x2="${50 + 38 * Math.cos(a)}" y2="${50 + 38 * Math.sin(a)}" stroke="${p.hue}" stroke-opacity=".45" stroke-width=".3"/>`; }).join('')}</svg>
      <div class="mp-core">the<br>creating<br>co.</div><div class="mp-list">${P.map((p, i) => { const a = -Math.PI / 2 + i * Math.PI / 3; return `<a class="mp-node" href="${p.href}" style="--h:${p.hue};left:${50 + 38 * Math.cos(a)}%;top:${50 + 38 * Math.sin(a)}%"><span class="th"><img src="${p.img}" alt=""></span><b>${esc(p.name)}</b><small>${esc(p.tag)}</small><p>${esc(p.line)}</p></a>`; }).join('')}</div></div></main>`,
  };

  // 3. CREATIVE DESKTOP: the homepage is a playful workspace; each offering is a window, the dock holds the apps.
  C.desktop = {
    css: `body{min-height:100vh;background:linear-gradient(135deg,#ffd6e7 0%,#d9d2ff 40%,#c3f0e4 100%);color:#16131f;overflow-x:hidden}
.dk-bar{display:flex;justify-content:space-between;align-items:center;height:36px;padding:0 18px;background:rgba(255,255,255,.55);backdrop-filter:blur(12px);font-size:14px;font-weight:600}
.dk-bar nav{display:flex;gap:18px}.dk-bar a{text-decoration:none}
.dk{position:relative;max-width:1400px;height:calc(100vh - 36px);min-height:760px;margin:0 auto}
.dk-hello{position:absolute;left:40px;top:44px;max-width:460px}.dk-hello h1{font-size:clamp(40px,5vw,72px);line-height:.95;letter-spacing:-.04em;margin:0 0 14px}.dk-hello p{font-size:18px;line-height:1.45;margin:0;color:#3d3852}
.win{position:absolute;width:var(--w);background:#fff;border-radius:16px;box-shadow:0 24px 60px rgba(40,20,90,.25),0 0 0 1px rgba(0,0,0,.06);overflow:hidden;text-decoration:none;cursor:grab;transition:box-shadow .2s}
.win:hover{box-shadow:0 30px 70px rgba(40,20,90,.35),0 0 0 2px var(--h)}
.win .tb{display:flex;align-items:center;gap:7px;padding:9px 12px;background:var(--h);font-size:13px;font-weight:700}.win .tb i{width:11px;height:11px;border-radius:50%;background:rgba(0,0,0,.18)}.win .tb span{margin-left:6px}
.win .sc{height:var(--ih);overflow:hidden}.win .sc img{width:100%;height:100%;object-fit:cover;object-position:left top}
.win .ft{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 14px;font-size:14px;color:#3d3852}.win .ft b{color:#5136b4;white-space:nowrap}
.dock{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);display:flex;gap:10px;padding:10px 14px;border-radius:24px;background:rgba(255,255,255,.6);backdrop-filter:blur(14px);box-shadow:0 10px 30px rgba(40,20,90,.18)}
.dock a{width:52px;height:52px;border-radius:14px;background:#fff;display:grid;place-items:center;transition:transform .15s;position:relative}.dock a:hover{transform:translateY(-8px) scale(1.12)}.dock img{width:34px;height:34px}
.dock a::after{content:attr(aria-label);position:absolute;bottom:64px;white-space:nowrap;font-size:12px;font-weight:600;background:#16131f;color:#fff;padding:4px 8px;border-radius:6px;opacity:0;pointer-events:none;transition:opacity .15s}.dock a:hover::after{opacity:1}
@media(max-width:900px){.dk{height:auto;min-height:0;padding:24px 16px 120px}.dk-hello{position:static;margin-bottom:22px}.win{position:relative;left:auto!important;top:auto!important;width:100%;margin-bottom:16px;transform:none!important}.win .sc{height:170px}.dock{position:fixed;max-width:calc(100% - 24px);overflow-x:auto}.dock a{flex:0 0 46px;width:46px;height:46px}.dk-bar nav{display:none}.dk-drag{display:none}.win .sc{height:170px!important}}`,
    html: () => {
      const spots = [[40, 8, 420, 220, -2], [74, 34, 290, 150, 3], [5, 44, 330, 170, -3], [28, 55, 360, 180, 2], [56, 63, 280, 140, -1], [76, 4, 240, 110, 4]];
      const dock = ['form', 'luma', 'stemdeck', 'captions', 'split', 'glyph-studio', 'bounce', 'reclaim', 'librarian', 'sessions'];
      return `<div class="dk-bar"><b>thecreatingco.</b><nav><a href="/tools/">Tools</a><a href="/learn/">Learn</a><a href="/community/network">Community</a><a href="/about/">About</a></nav><span>Free · public alpha</span></div>
      <main class="dk"><div class="dk-hello"><h1>Your creative desktop.</h1><p>Studios, tools, a community and a curious browser. Open whatever you need.<span class="dk-drag"> Drag the windows around.</span></p></div>
      ${P.map((p, i) => { const [x, y, w, ih, r] = spots[i]; return `<a class="win" href="${p.href}" style="--h:${p.hue};--w:${w}px;--ih:${ih}px;left:${x}%;top:${y}%;transform:rotate(${r}deg)"><div class="tb"><i></i><i></i><i></i><span>${esc(p.name)}</span></div><div class="sc"><img src="${p.img}" alt="" draggable="false"></div><div class="ft"><span>${esc(p.tag)}</span><b>Open →</b></div></a>`; }).join('')}
      <nav class="dock" aria-label="Apps">${dock.map(d => `<a href="/tools/" aria-label="${d.replace('-studio', '').replace(/^./, c => c.toUpperCase())}"><img src="/assets/app-logos/${d}.svg" alt=""></a>`).join('')}</nav></main>`;
    },
    init: root => {
      if (matchMedia('(max-width:900px)').matches) return;
      let z = 10;
      root.querySelectorAll('.win').forEach(w => {
        let sx, sy, ox, oy, moved;
        w.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; ox = w.offsetLeft; oy = w.offsetTop; moved = false; w.style.zIndex = ++z; w.setPointerCapture(e.pointerId); });
        w.addEventListener('pointermove', e => { if (sx == null) return; const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.abs(dx) + Math.abs(dy) > 4) moved = true; w.style.left = ox + dx + 'px'; w.style.top = oy + dy + 'px'; });
        w.addEventListener('pointerup', () => { sx = null; });
        w.addEventListener('click', e => { if (moved) e.preventDefault(); });
      });
    },
  };

  // 4. MAGAZINE COVER: the homepage is this month's issue; every offering is a story with a page number.
  C.magazine = {
    css: `body{background:#efe9dc;color:#1b1813}
.mg{max-width:1280px;margin:0 auto;padding:18px 32px 0}
.mg-top{display:flex;justify-content:space-between;font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;border-bottom:2px solid #1b1813;padding-bottom:10px}
.mg-mast{font-family:Georgia,'Times New Roman',serif;font-size:clamp(40px,13.5vw,196px);line-height:.82;letter-spacing:-.05em;margin:14px 0 8px;font-weight:700}.mg-mast span{font-style:italic;color:#c2410c}
.mg-sub{display:flex;justify-content:space-between;gap:20px;border-top:1px solid #1b1813;border-bottom:1px solid #1b1813;padding:8px 0;font-size:15px}
.mg-grid{display:grid;grid-template-columns:1.6fr 1fr;gap:32px;padding:28px 0 40px}
.mg-cover{position:relative;text-decoration:none;display:block}.mg-cover .im{aspect-ratio:16/10;overflow:hidden;border:2px solid #1b1813}.mg-cover img{width:100%;height:100%;object-fit:cover;object-position:left top;filter:saturate(1.1)}
.mg-cover .kick{font-size:13px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#c2410c;margin:16px 0 6px}
.mg-cover h2{font-family:Georgia,serif;font-size:clamp(32px,4vw,54px);line-height:1;margin:0 0 10px;letter-spacing:-.02em}.mg-cover p{font-size:18px;line-height:1.5;margin:0;max-width:40ch}
.mg-toc h3{font-size:13px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;margin:0 0 6px;padding-bottom:8px;border-bottom:2px solid #1b1813}
.mg-toc a{display:grid;grid-template-columns:42px 1fr;gap:2px 12px;padding:14px 0;border-bottom:1px solid rgba(27,24,19,.25);text-decoration:none}
.mg-toc a:hover b{text-decoration:underline;text-decoration-thickness:2px}
.mg-toc .pg{font-family:Georgia,serif;font-size:28px;font-style:italic;color:#c2410c;grid-row:span 2;line-height:1}.mg-toc b{font-family:Georgia,serif;font-size:22px}.mg-toc span{font-size:15px;line-height:1.4;color:#4b453a}
.mg-tick{overflow:hidden;background:#1b1813;color:#efe9dc;font-size:15px;font-weight:600;padding:12px 0;white-space:nowrap}.mg-tick div{display:inline-block;animation:tick 40s linear infinite;padding-left:100%}.mg-tick b{color:#ffd166;margin:0 10px 0 28px}
@keyframes tick{to{transform:translateX(-100%)}}
@media(max-width:820px){.mg{padding:14px 18px 0}.mg-grid{grid-template-columns:1fr;gap:26px}.mg-sub{flex-direction:column;gap:2px;font-size:14px}.mg-top span:last-child{display:none}.mg-mast{font-size:11.6vw}}`,
    html: () => `<main class="mg"><div class="mg-top"><span>Issue 12 · December 2026</span><span>Free · Public alpha</span><span><a href="/about/" style="text-decoration:none">About us</a></span></div>
      <h1 class="mg-mast">thecreating<span>co.</span></h1>
      <div class="mg-sub"><span>Tools to create. A place to connect.</span><span>Made by artists and tech nerds.</span></div>
      <div class="mg-grid"><a class="mg-cover" href="${P[0].href}"><div class="im"><img src="${P[0].img}" alt=""></div><p class="kick">Cover story · Momentium Suite</p><h2>One idea, four studios, every way to make it.</h2><p>${esc(P[0].line)}</p></a>
      <nav class="mg-toc" aria-label="In this issue"><h3>In this issue</h3>${P.map((p, i) => `<a href="${p.href}"><span class="pg">${String(i * 6 + 4).padStart(2, '0')}</span><b>${esc(p.name)}</b><span>${esc(p.line)}</span></a>`).join('')}</nav></div></main>
      <div class="mg-tick" aria-label="What's new"><div><b>NEW</b>Bring your Community profile into NOW Messenger<b>NEW</b>Three fresh creative spaces: Animate, Moodboard, Portfolio<b>MAC</b>Reclaim free public alpha for macOS 13+<b>MAC</b>Ghost comes to Mac<b>STORE</b>Independent shops in Momentous</div></div>`,
  };

  window.tccConcept = name => {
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
