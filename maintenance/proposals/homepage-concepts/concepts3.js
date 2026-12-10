// Round 3: experimental homepage concepts (N–Q). Preview only.
// Run on https://thecreatingco.com/, then window.tccConcept3('board' | 'radio' | 'select' | 'receipt'). Reload to undo.
(() => {
  const P = [
    { id: 'suite', name: 'Momentium Suite', short: 'SUITE', kind: 'Make', tag: 'Four creative studios', line: 'Shape it in Form, build its world in Luma, find its sound in StemDeck, bring it to life in ScenePilot.', href: '/suite/', img: '/assets/verified-starters/luma.jpg', hue: '#e4ff6b', freq: '88.1', stats: [5, 4, 3] },
    { id: 'apps', name: 'Apps & tools', short: 'TOOLS', kind: 'Make', tag: 'Small tools, Mac apps', line: 'Captions, Split, Glyph, Reclaim and more focused tools. Free in public alpha.', href: '/tools/', img: '/assets/reclaim/mac-smart-scan.png', hue: '#9fd2ff', freq: '91.7', stats: [4, 5, 2] },
    { id: 'circle', name: 'The Circle', short: 'CIRCLE', kind: 'Connect', tag: 'Community', line: 'Share what you make, post tracks and links, and find people who like what you like.', href: '/community/network', img: '/start/media/circle-20261012.png', hue: '#c8f0a8', freq: '95.3', stats: [2, 3, 5] },
    { id: 'now', name: 'NOW Messenger', short: 'NOW', kind: 'Connect', tag: 'Group chat', line: 'Rooms for a little while or the long run, with video chat and PictoChat.', href: '/products/now/', img: '/start/media/now-20261012.png', hue: '#cdb8ff', freq: '99.9', stats: [2, 4, 5] },
    { id: 'hole', name: 'HOLE', short: 'HOLE', kind: 'Explore', tag: 'Curious browser', line: 'Search the web, follow related ideas and keep what you find in Trails.', href: '/products/hole/', img: '/start/media/hole-20261012.png', hue: '#ffb995', freq: '102.5', stats: [3, 5, 3] },
    { id: 'store', name: 'Momentous', short: 'STORE', kind: 'Explore', tag: 'The store', line: 'Apps, digital products and independent shops. Browse the charts or list your own.', href: 'https://momentous-store.netlify.app/', img: '/start/media/store-charts.jpg', hue: '#ffe27a', freq: '106.8', stats: [3, 2, 4] },
  ];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const base = `@font-face{font-family:CreatecoShell;src:url(/assets/form-origin/geist-98bbbccb.woff2) format("woff2");font-weight:100 900;font-display:swap}
*{box-sizing:border-box}html,body{margin:0}body{font-family:CreatecoShell,Arial,sans-serif;-webkit-font-smoothing:antialiased}a{color:inherit}img{display:block;max-width:100%}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;
  const C = {};

  // N. MOODBOARD: a pinboard of polaroids, tape, sticky notes and string. Pin positions can be dragged.
  C.board = {
    css: `body{background:#c89b6d url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .22 0 0 0 0 .1 0 0 0 .35 0'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E");color:#1d1a16;min-height:100vh;overflow-x:hidden}
.bd{position:relative;max-width:1360px;height:max(100vh,900px);margin:0 auto}
.bd-title{position:absolute;left:4%;top:5%;width:min(430px,40%);background:#fff8d6;padding:26px 26px 30px;transform:rotate(-2.5deg);box-shadow:4px 8px 18px rgba(0,0,0,.25);font-family:'Marker Felt','Comic Sans MS','Bradley Hand',cursive}
.bd-title h1{margin:0 0 10px;font-size:44px;line-height:1.02}.bd-title p{margin:0;font-size:20px;line-height:1.35}
.bd-title::before,.pol::before{content:"";position:absolute;top:-14px;left:50%;width:110px;height:30px;transform:translateX(-50%) rotate(-3deg);background:rgba(255,255,255,.55);box-shadow:0 1px 3px rgba(0,0,0,.15)}
.pol{position:absolute;width:var(--w);background:#fff;padding:12px 12px 16px;box-shadow:5px 10px 22px rgba(0,0,0,.3);text-decoration:none;transform:rotate(var(--r));transition:transform .2s,box-shadow .2s;cursor:grab}
.pol:hover{transform:rotate(0) scale(1.04);box-shadow:8px 16px 30px rgba(0,0,0,.35);z-index:9}
.pol .ph{display:block;aspect-ratio:4/3;overflow:hidden;background:#eee}.pol img{width:100%;height:100%;object-fit:cover;object-position:left top}
.pol b{display:block;margin-top:10px;font-family:'Marker Felt','Comic Sans MS','Bradley Hand',cursive;font-size:24px}
.pol small{display:block;font-size:14px;color:#5b5348;line-height:1.35}
.note{position:absolute;width:180px;padding:16px;font-family:'Marker Felt','Comic Sans MS','Bradley Hand',cursive;font-size:19px;line-height:1.25;box-shadow:3px 6px 12px rgba(0,0,0,.22);transform:rotate(var(--r))}
.pin{position:absolute;width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ff8a8a,#c1121f);box-shadow:2px 3px 4px rgba(0,0,0,.4);left:50%;top:-6px;transform:translateX(-50%)}
.bd svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
@media(max-width:860px){.bd{height:auto;padding:30px 18px 50px;display:grid;gap:30px}.bd-title,.pol,.note{position:relative;left:auto!important;top:auto!important;width:auto}.bd-title{width:auto}.bd svg,.note{display:none}.pol:nth-child(odd){margin-left:10%}.pol:nth-child(even){margin-right:10%}}`,
    html: () => {
      const spots = [[47, 6, 320, -4], [76, 10, 260, 5], [10, 46, 270, 3], [38, 50, 300, -2], [66, 56, 250, 4], [82, 44, 220, -6]];
      const notes = [[33, 32, '#ffb3c7', 3, 'free in public alpha!'], [62, 38, '#b8f2e6', -4, 'made by artists + tech nerds'], [5, 80, '#ffe27a', -2, 'start anywhere →']];
      return `<main class="bd"><svg aria-hidden="true"><path d="M 360 230 C 520 300, 640 300, 760 240" stroke="#c1121f" stroke-width="2" fill="none"/><path d="M 300 560 C 420 520, 520 520, 560 560" stroke="#c1121f" stroke-width="2" fill="none"/><path d="M 900 300 C 980 380, 1050 420, 1120 460" stroke="#c1121f" stroke-width="2" fill="none"/></svg>
        <div class="bd-title"><h1>thecreatingco.</h1><p>Our moodboard of everything we're making. Grab whatever catches your eye.</p></div>
        ${P.map((p, i) => { const [x, y, w, r] = spots[i]; return `<a class="pol" href="${p.href}" style="left:${x}%;top:${y}%;--w:${w}px;--r:${r}deg"><span class="pin"></span><span class="ph"><img src="${p.img}" alt="" draggable="false"></span><b>${esc(p.name)}</b><small>${esc(p.line)}</small></a>`; }).join('')}
        ${notes.map(([x, y, c, r, t]) => `<div class="note" aria-hidden="true" style="left:${x}%;top:${y}%;background:${c};--r:${r}deg">${t}</div>`).join('')}</main>`;
    },
    init: r => {
      if (matchMedia('(max-width:860px)').matches) return;
      r.querySelectorAll('.pol').forEach(w => {
        let sx, sy, ox, oy, moved;
        w.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; ox = w.offsetLeft; oy = w.offsetTop; moved = false; w.setPointerCapture(e.pointerId); });
        w.addEventListener('pointermove', e => { if (sx == null) return; const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.abs(dx) + Math.abs(dy) > 4) moved = true; w.style.left = ox + dx + 'px'; w.style.top = oy + dy + 'px'; });
        w.addEventListener('pointerup', () => { sx = null; });
        w.addEventListener('click', e => { if (moved) e.preventDefault(); });
      });
    },
  };

  // O. RADIO: a piece of hardware. Turn the dial (drag, scroll, arrows or tap a preset) to tune into each product.
  C.radio = {
    css: `body{background:radial-gradient(900px 600px at 50% 30%,#3a2f2a,#140f0d);color:#f1e7d8;min-height:100vh;display:grid;place-items:center}
.rd-wrap{width:min(1100px,94vw);padding:30px 0}
.rd-brand{display:flex;justify-content:space-between;align-items:baseline;margin:0 8px 14px;font-weight:700;letter-spacing:.06em}.rd-brand b{font-size:22px;letter-spacing:-.01em}.rd-brand span{font-size:13px;opacity:.7;text-transform:uppercase}
.rd{display:grid;grid-template-columns:1.5fr 1fr;gap:28px;padding:30px;border-radius:34px;background:linear-gradient(160deg,#d7c4a8,#a98d6b);box-shadow:inset 0 2px 0 rgba(255,255,255,.5),inset 0 -6px 0 rgba(0,0,0,.2),0 40px 80px rgba(0,0,0,.6);color:#2a201a}
.rd-screen{position:relative;border-radius:18px;background:#101510;padding:16px;box-shadow:inset 0 0 0 4px #2a201a,inset 0 0 40px rgba(0,0,0,.8);overflow:hidden;min-height:400px;display:flex;flex-direction:column}
.rd-freq{display:flex;justify-content:space-between;align-items:baseline;font-family:ui-monospace,Menlo,monospace;color:#9dff7a;text-shadow:0 0 10px rgba(157,255,122,.6)}.rd-freq b{font-size:44px}.rd-freq span{font-size:14px;letter-spacing:.1em}
.rd-scale{position:relative;height:30px;margin:10px 0 14px;border-top:1px solid #3c5a33;background:repeating-linear-gradient(90deg,#3c5a33 0 1px,transparent 1px 16px)}.rd-needle{position:absolute;top:-4px;width:3px;height:36px;background:#ff5a3c;box-shadow:0 0 10px #ff5a3c;transition:left .5s cubic-bezier(.3,1.4,.5,1)}
.rd-show{flex:1;display:grid;grid-template-columns:1.1fr 1fr;gap:16px;align-items:center;color:#e9f7e1;text-decoration:none}
.rd-show .im{aspect-ratio:4/3;border-radius:10px;overflow:hidden;filter:sepia(.25) saturate(1.1);box-shadow:0 0 0 2px #3c5a33}.rd-show img{width:100%;height:100%;object-fit:cover;object-position:left top}
.rd-show h2{margin:0 0 6px;font-size:30px;letter-spacing:-.02em}.rd-show p{margin:0 0 12px;font-size:16px;line-height:1.45;color:#b9d8ac}.rd-show em{font-style:normal;font-weight:700;color:#9dff7a}
.rd-static{position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='1.2'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='.9'/%3E%3C/svg%3E");opacity:0;pointer-events:none;mix-blend-mode:screen}
.rd-static.on{animation:stat .35s steps(4)}@keyframes stat{0%,100%{opacity:0}30%{opacity:.8}}
.rd-ctl{display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:18px}
.rd-grill{width:100%;height:110px;border-radius:14px;background:radial-gradient(circle,#2a201a 2.2px,transparent 2.6px) 0 0/12px 12px;opacity:.7}
.rd-knob{position:relative;width:200px;height:200px;border-radius:50%;background:conic-gradient(from 0deg,#3b2f28,#6b574a,#3b2f28,#6b574a,#3b2f28);box-shadow:0 14px 30px rgba(0,0,0,.45),inset 0 0 0 10px #2a201a;cursor:grab;touch-action:none;transition:transform .5s cubic-bezier(.3,1.4,.5,1)}
.rd-knob::after{content:"";position:absolute;left:50%;top:18px;width:8px;height:40px;border-radius:4px;background:#f1e7d8;transform:translateX(-50%)}
.rd-knob:focus-visible{outline:4px solid #ff5a3c;outline-offset:6px}
.rd-pre{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%}.rd-pre button{font:inherit;font-size:13px;font-weight:800;letter-spacing:.06em;padding:10px 4px;border:0;border-radius:10px;background:#efe3d0;color:#2a201a;box-shadow:0 4px 0 #7b6450;cursor:pointer}.rd-pre button[aria-pressed=true]{transform:translateY(3px);box-shadow:0 1px 0 #7b6450;background:#ff5a3c;color:#fff}
.rd-hint{text-align:center;margin-top:14px;font-size:14px;opacity:.65}
@media(max-width:820px){.rd{grid-template-columns:1fr;padding:18px;gap:18px}.rd-show{grid-template-columns:1fr}.rd-show h2{font-size:24px}.rd-freq b{font-size:34px}.rd-grill{display:none}.rd-knob{width:150px;height:150px}.rd-screen{min-height:0}.rd-brand span{display:none}}`,
    html: () => `<div class="rd-wrap"><div class="rd-brand"><b>thecreatingco.</b><span>Model TC-6 · six stations</span></div>
      <div class="rd"><div class="rd-screen" aria-live="polite"><div class="rd-freq"><b class="f">88.1</b><span class="k">MAKE · FM</span></div><div class="rd-scale"><i class="rd-needle"></i></div><a class="rd-show" href="#"><span class="im"><img alt=""></span><span><h2></h2><p></p><em>Tune in →</em></span></a><div class="rd-static"></div></div>
      <div class="rd-ctl"><div class="rd-grill" aria-hidden="true"></div><div class="rd-knob" role="slider" tabindex="0" aria-label="Tuning dial" aria-valuemin="1" aria-valuemax="6" aria-valuenow="1"></div><div class="rd-pre">${P.map((p, i) => `<button type="button" data-i="${i}">${p.short}</button>`).join('')}</div></div></div>
      <p class="rd-hint">Turn the dial, scroll, use ← → or tap a preset.</p></div>`,
    init: r => {
      let cur = 0; const knob = r.querySelector('.rd-knob'), show = r.querySelector('.rd-show'), st = r.querySelector('.rd-static');
      const tune = i => {
        cur = (i + P.length) % P.length; const p = P[cur];
        st.classList.remove('on'); void st.offsetWidth; st.classList.add('on');
        r.querySelector('.f').textContent = p.freq; r.querySelector('.k').textContent = p.kind.toUpperCase() + ' · FM';
        r.querySelector('.rd-needle').style.left = (6 + cur * 17.5) + '%';
        knob.style.transform = `rotate(${cur * 55 - 140}deg)`; knob.setAttribute('aria-valuenow', cur + 1); knob.setAttribute('aria-valuetext', p.name);
        show.href = p.href; show.querySelector('img').src = p.img; show.querySelector('h2').textContent = p.name; show.querySelector('p').textContent = p.line;
        r.querySelectorAll('.rd-pre button').forEach((b, j) => b.setAttribute('aria-pressed', j === cur));
      };
      r.querySelectorAll('.rd-pre button').forEach(b => b.onclick = () => tune(+b.dataset.i));
      knob.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { tune(cur + 1); e.preventDefault(); } if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { tune(cur - 1); e.preventDefault(); } });
      knob.addEventListener('wheel', e => { e.preventDefault(); tune(cur + (e.deltaY > 0 ? 1 : -1)); }, { passive: false });
      let sx = null; knob.addEventListener('pointerdown', e => { sx = e.clientX; knob.setPointerCapture(e.pointerId); });
      knob.addEventListener('pointermove', e => { if (sx == null) return; if (Math.abs(e.clientX - sx) > 40) { tune(cur + (e.clientX > sx ? 1 : -1)); sx = e.clientX; } });
      knob.addEventListener('pointerup', () => sx = null);
      tune(0); r._tune = tune;
    },
  };

  // P. SELECT SCREEN: pick your path like choosing a player. Big preview, stat bars, "press start".
  C.select = {
    css: `body{background:#120a2a;color:#fff;min-height:100vh;font-family:ui-monospace,Menlo,Consolas,monospace;overflow-x:hidden}
body::after{content:"";position:fixed;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(0,0,0,.18) 0 2px,transparent 2px 4px)}
.sl{max-width:1240px;margin:0 auto;padding:24px 28px 40px}
.sl-top{display:flex;justify-content:space-between;align-items:center;font-size:14px;letter-spacing:.12em;color:#b7a8ff}.sl-top b{font-family:CreatecoShell,Arial,sans-serif;font-size:22px;letter-spacing:-.01em;color:#fff}
.sl h1{text-align:center;font-size:clamp(28px,4.4vw,56px);letter-spacing:.08em;margin:22px 0 26px;color:#ffe27a;text-shadow:4px 4px 0 #ff3d7f,8px 8px 0 #3d1cff}
.sl-main{display:grid;grid-template-columns:1.05fr 1fr;gap:26px;align-items:stretch}
.sl-prev{position:relative;border:4px solid #fff;background:#1e1440;padding:16px;box-shadow:8px 8px 0 var(--h)}
.sl-prev .im{aspect-ratio:16/10;overflow:hidden;border:3px solid #000;image-rendering:pixelated}.sl-prev img{width:100%;height:100%;object-fit:cover;object-position:left top}
.sl-prev h2{margin:14px 0 4px;font-size:30px;letter-spacing:.06em;color:var(--h)}.sl-prev p{margin:0 0 14px;font-size:15px;line-height:1.5;color:#d9d2ff}
.sl-stats{display:grid;gap:6px;margin-bottom:14px;font-size:13px;letter-spacing:.1em}.sl-stats div{display:grid;grid-template-columns:110px 1fr;align-items:center}.sl-stats i{display:flex;gap:4px}.sl-stats i span{width:22px;height:12px;background:#3a2c6e}.sl-stats i span.on{background:var(--h)}
.sl-start{display:inline-block;font:inherit;font-size:18px;font-weight:800;letter-spacing:.14em;padding:14px 22px;background:#ff3d7f;color:#fff;text-decoration:none;box-shadow:5px 5px 0 #000;animation:blinky 1.2s steps(2) infinite}
@keyframes blinky{50%{background:#ffe27a;color:#120a2a}}
.sl-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;align-content:start}
.sl-grid button{position:relative;font:inherit;cursor:pointer;padding:0;border:4px solid #3a2c6e;background:#1e1440;color:#fff;aspect-ratio:1;overflow:hidden;transition:transform .12s}
.sl-grid button img{width:100%;height:70%;object-fit:cover;object-position:left top;filter:grayscale(.7) brightness(.8)}
.sl-grid button span{display:block;padding:8px 6px;font-size:14px;font-weight:800;letter-spacing:.1em}
.sl-grid button[aria-pressed=true]{border-color:var(--h);transform:scale(1.05);box-shadow:0 0 0 4px #fff,0 0 30px var(--h)}.sl-grid button[aria-pressed=true] img{filter:none}
.sl-grid button[aria-pressed=true]::before{content:"P1";position:absolute;top:6px;left:6px;background:#ff3d7f;padding:2px 6px;font-size:12px;font-weight:800;z-index:1}
.sl-foot{text-align:center;margin-top:24px;font-size:13px;letter-spacing:.14em;color:#b7a8ff}
@media(max-width:860px){.sl{padding:18px 16px 30px}.sl-main{grid-template-columns:1fr}.sl-grid{grid-template-columns:repeat(3,1fr);gap:10px;order:-1}.sl-grid button span{font-size:11px;padding:6px 4px}.sl-prev h2{font-size:24px}.sl-top span{display:none}}`,
    html: () => `<main class="sl"><div class="sl-top"><b>thecreatingco.</b><span>FREE PLAY · PUBLIC ALPHA</span></div><h1>CHOOSE YOUR PATH</h1>
      <div class="sl-main"><div class="sl-prev" aria-live="polite"><div class="im"><img alt=""></div><h2></h2><p></p><div class="sl-stats"></div><a class="sl-start" href="#">▶ PRESS START</a></div>
      <div class="sl-grid" role="group" aria-label="Choose a product">${P.map((p, i) => `<button type="button" data-i="${i}" style="--h:${p.hue}"><img src="${p.img}" alt=""><span>${p.short}</span></button>`).join('')}</div></div>
      <p class="sl-foot">← → TO CHOOSE · ENTER TO START</p></main>`,
    init: r => {
      let cur = 0; const prev = r.querySelector('.sl-prev');
      const pick = i => {
        cur = (i + P.length) % P.length; const p = P[cur];
        prev.style.setProperty('--h', p.hue); prev.querySelector('img').src = p.img; prev.querySelector('h2').textContent = p.name.toUpperCase(); prev.querySelector('p').textContent = p.line;
        prev.querySelector('.sl-stats').innerHTML = [['CREATE', p.stats[0]], ['FOCUS', p.stats[1]], ['SOCIAL', p.stats[2]]].map(([k, v]) => `<div><span>${k}</span><i>${[1, 2, 3, 4, 5].map(n => `<span class="${n <= v ? 'on' : ''}"></span>`).join('')}</i></div>`).join('');
        prev.querySelector('.sl-start').href = p.href;
        r.querySelectorAll('.sl-grid button').forEach((b, j) => b.setAttribute('aria-pressed', j === cur));
      };
      r.querySelectorAll('.sl-grid button').forEach(b => b.onclick = () => pick(+b.dataset.i));
      document.addEventListener('keydown', e => { if (!r.querySelector('.sl')) return; if (e.key === 'ArrowRight') pick(cur + 1); if (e.key === 'ArrowLeft') pick(cur - 1); if (e.key === 'Enter' && document.activeElement.tagName !== 'A') location.href = P[cur].href; });
      pick(0); r._pick = pick;
    },
  };

  // Q. RECEIPT: the homepage is a printed receipt. Every product is a line item, all FREE.
  C.receipt = {
    css: `body{background:#2d2a26;min-height:100vh;color:#222;font-family:ui-monospace,'Courier New',monospace;display:flex;justify-content:center;padding:40px 16px 80px}
.rc{position:relative;width:min(460px,100%);background:#fbfaf6;padding:34px 30px 40px;box-shadow:0 30px 60px rgba(0,0,0,.5);animation:print 1.4s steps(18) both;transform-origin:top}
.rc::after{content:"";position:absolute;left:0;right:0;bottom:-14px;height:14px;background:linear-gradient(-45deg,transparent 10px,#fbfaf6 0) 0 0/20px 14px,linear-gradient(45deg,transparent 10px,#fbfaf6 0) 0 0/20px 14px}
@keyframes print{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0 0 -20px 0)}}
.rc header{text-align:center}.rc h1{font-family:CreatecoShell,Arial,sans-serif;font-size:34px;letter-spacing:-.03em;margin:0}.rc .sm{font-size:13px;line-height:1.5;color:#555}
.rc hr{border:0;border-top:2px dashed #999;margin:18px 0}
.rc ol{list-style:none;margin:0;padding:0}
.rc li a{display:grid;grid-template-columns:28px 1fr auto;gap:2px 8px;padding:9px 6px;text-decoration:none;border-radius:4px}.rc li a:hover{background:#fff2a8}
.rc li .q{color:#888}.rc li b{font-size:16px;text-transform:uppercase}.rc li .pr{font-weight:700}.rc li small{grid-column:2/4;font-size:13px;line-height:1.4;color:#555}
.rc .tot{display:flex;justify-content:space-between;font-size:15px;padding:3px 6px}.rc .tot.big{font-size:22px;font-weight:800;margin-top:6px}
.rc .bar{height:60px;margin:22px auto 6px;width:85%;background:repeating-linear-gradient(90deg,#222 0 2px,transparent 2px 4px,#222 4px 7px,transparent 7px 9px,#222 9px 10px,transparent 10px 14px)}
.rc .thx{text-align:center;font-size:14px;line-height:1.6}
.rc .cta{display:block;text-align:center;margin-top:16px;padding:14px;background:#222;color:#fbfaf6;font-weight:700;letter-spacing:.08em;text-decoration:none}
.rc-side{position:fixed;left:40px;top:50%;transform:translateY(-50%);color:#f1ece2;font-family:CreatecoShell,Arial,sans-serif;max-width:260px}.rc-side h2{font-size:42px;line-height:1;letter-spacing:-.03em;margin:0 0 12px}.rc-side p{font-size:17px;line-height:1.45;color:#c9c2b5;margin:0}
@media(max-width:1000px){.rc-side{display:none}body{padding:20px 10px 60px}.rc{padding:26px 18px 34px}}`,
    html: () => {
      const d = new Date();
      return `<aside class="rc-side"><h2>Everything you get.</h2><p>All of it, itemised. It costs nothing to start. Tap any line to open it.</p></aside>
      <main class="rc"><header><h1>thecreatingco.</h1><div class="sm">TOOLS TO CREATE · A PLACE TO CONNECT<br>ORDER #TC-${String(d.getDate()).padStart(2, '0')}${d.getMonth() + 1}-001 · ${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase()}</div></header><hr>
      <ol>${P.map(p => `<li><a href="${p.href}"><span class="q">1×</span><b>${esc(p.name)}</b><span class="pr">${p.id === 'store' ? 'FREE TO BROWSE' : 'FREE'}</span><small>${esc(p.line)}</small></a></li>`).join('')}</ol><hr>
      <div class="tot"><span>SUBTOTAL</span><span>$0.00</span></div><div class="tot"><span>CURIOSITY</span><span>INCLUDED</span></div><div class="tot big"><span>TOTAL TO START</span><span>$0.00</span></div>
      <div class="bar" aria-hidden="true"></div><p class="thx">PUBLIC ALPHA · THANK YOU FOR MAKING THINGS<br>MADE BY ARTISTS AND TECH NERDS</p>
      <a class="cta" href="/tools/">START WITH THE TOOLS →</a></main>`;
    },
  };

  window.tccConcept3 = name => {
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
