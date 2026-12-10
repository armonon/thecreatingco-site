/* Homepage concepts, round 5 (V-Y). Preview only: paste into the console on https://thecreatingco.com/
   then run tccConcept5('departures' | 'orbit' | 'building' | 'stamps'). Nothing here ships. */
(() => {
  const P = [
    { name: 'Momentium Suite', kind: 'Make', line: 'Shape it in Form, build its world in Luma, find its sound in StemDeck, bring it to life in ScenePilot.', href: '/suite/', img: '/assets/verified-starters/luma.jpg', hue: '#e4ff6b', gate: 'M1', status: 'Boarding', time: '09:00', room: 'Studio floor' },
    { name: 'Apps & tools', kind: 'Make', line: 'Captions, Split, Glyph, Reclaim and more focused tools. Free in public alpha.', href: '/tools/', img: '/assets/reclaim/mac-smart-scan.png', hue: '#9fd2ff', gate: 'M2', status: 'On time', time: '09:15', room: 'Workshop' },
    { name: 'The Circle', kind: 'Connect', line: 'Share what you make, post tracks and links, and find people who like what you like.', href: '/community/network', img: '/start/media/circle-20261012.png', hue: '#c8f0a8', gate: 'C1', status: 'Boarding', time: '09:30', room: 'Lounge' },
    { name: 'NOW Messenger', kind: 'Connect', line: 'Rooms for a little while or the long run, with video chat and PictoChat.', href: '/products/now/', img: '/start/media/now-20261012.png', hue: '#cdb8ff', gate: 'C2', status: 'Now open', time: '09:45', room: 'Chat rooms' },
    { name: 'HOLE', kind: 'Explore', line: 'Search the web, follow related ideas and keep what you find in Trails.', href: '/products/hole/', img: '/start/media/hole-20261012.png', hue: '#ffb995', gate: 'E1', status: 'On time', time: '10:00', room: 'Library' },
    { name: 'Momentous', kind: 'Explore', line: 'Apps, digital products and independent shops. Browse the charts or list your own.', href: 'https://momentous-store.netlify.app/', img: '/start/media/store-charts.jpg', hue: '#ffe27a', gate: 'E2', status: 'Now open', time: '10:15', room: 'Shop floor' },
  ];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const base = `@font-face{font-family:CreatecoShell;src:url(/assets/form-origin/geist-98bbbccb.woff2) format("woff2");font-weight:100 900;font-display:swap}
*{box-sizing:border-box}html,body{margin:0}body{font-family:CreatecoShell,Arial,sans-serif;-webkit-font-smoothing:antialiased}a{color:inherit}img{display:block;max-width:100%}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;
  const C = {};

  /* V: split-flap departures board */
  C.departures = {
    css: `body{background:#0d0f12;color:#f2f2f2;min-height:100vh}
.db{max-width:1260px;margin:0 auto;padding:28px 28px 50px}
.db-top{display:flex;justify-content:space-between;align-items:center;gap:16px}.db-top h1{margin:0;font-size:clamp(30px,4vw,54px);letter-spacing:-.03em;display:flex;align-items:center;gap:14px}.db-top h1 i{font-style:normal;background:#ffd400;color:#0d0f12;border-radius:10px;padding:2px 12px}
.db-clock{font:700 28px ui-monospace,Menlo,monospace;color:#ffd400}
.db-wrap{display:grid;grid-template-columns:1fr 340px;gap:24px;margin-top:24px;align-items:start}
.db-board{background:#16191e;border-radius:14px;padding:12px 16px;box-shadow:inset 0 0 0 2px #262a31}
.db-row{display:grid;grid-template-columns:70px 1fr 64px 130px;gap:14px;align-items:center;width:100%;padding:18px 6px;border:0;border-bottom:1px solid #262a31;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.db-row:last-child{border-bottom:0}.db-row:hover,.db-row.on{background:#1f242b}
.db-head{color:#8a919c;font-size:12px;letter-spacing:.14em;text-transform:uppercase;cursor:default}.db-head:hover{background:none}
.fl{display:flex;gap:2px;flex-wrap:wrap}.fl b{display:inline-grid;place-items:center;width:20px;height:30px;background:#0a0b0d;border-radius:3px;font:700 18px ui-monospace,Menlo,monospace;color:#f2f2f2;position:relative;overflow:hidden}
.fl b::after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:#000}
.fl b.flip{animation:flip .09s linear}@keyframes flip{50%{transform:scaleY(.1)}}
.db-time{font:700 18px ui-monospace,Menlo,monospace;color:#ffd400}.db-gate{font:700 18px ui-monospace,Menlo,monospace}
.db-st{font-size:13px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;padding:6px 10px;border-radius:6px;text-align:center}.db-st.Boarding{background:#22c55e;color:#04210f;animation:blink 1.2s steps(2) infinite}.db-st.On{background:#2a2f37;color:#e6e6e6}.db-st.Now{background:#ffd400;color:#1a1600}
@keyframes blink{50%{opacity:.55}}
.bp{display:block;background:#fff;color:#111;border-radius:18px;overflow:hidden;text-decoration:none;box-shadow:0 30px 60px rgba(0,0,0,.5)}
.bp-h{display:flex;justify-content:space-between;align-items:center;padding:14px 18px;background:var(--h);font-weight:800}.bp-h span{font-size:12px;letter-spacing:.14em}
.bp .im{aspect-ratio:16/10;overflow:hidden}.bp img{width:100%;height:100%;object-fit:cover;object-position:left top}
.bp-b{padding:16px 18px;border-top:2px dashed #ccc}.bp-b small{display:block;font-size:11px;letter-spacing:.14em;color:#777;text-transform:uppercase}.bp-b b{display:block;font-size:26px;margin:2px 0 6px;letter-spacing:-.02em}.bp-b p{margin:0 0 14px;font-size:14px;line-height:1.45;color:#444}
.bp-g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px}.bp-g div{font:700 18px ui-monospace,Menlo,monospace}.bp-g div small{font-family:CreatecoShell,Arial}
.bp-bar{height:46px;background:repeating-linear-gradient(90deg,#111 0 2px,#fff 2px 4px,#111 4px 7px,#fff 7px 9px,#111 9px 10px,#fff 10px 13px);border-radius:4px}
.bp-go{display:block;margin-top:12px;font-weight:800}
@media(max-width:900px){.db{padding:18px 12px 36px}.db-clock{display:none}.db-wrap{grid-template-columns:1fr}.db-row{grid-template-columns:1fr 78px;gap:8px;padding:12px 4px}.db-board{padding:6px 10px}.db-st{font-size:10px;padding:5px 4px}.db-time,.db-gate,.db-head{display:none}.fl{gap:1px}.fl b{width:13px;height:21px;font-size:12px}}`,
    html: () => `<main class="db"><div class="db-top"><h1><i>✈</i>Departures</h1><span class="db-clock">--:--</span></div>
      <div class="db-wrap"><div class="db-board" role="list"><div class="db-row db-head"><span>Time</span><span>Destination</span><span>Gate</span><span>Status</span></div>
      ${P.map((p, i) => `<button type="button" class="db-row" data-i="${i}" role="listitem"><span class="db-time">${p.time}</span><span class="fl" aria-label="${esc(p.name)}" data-t="${esc(p.name.toUpperCase())}"></span><span class="db-gate">${p.gate}</span><span class="db-st ${p.status.split(' ')[0]}">${p.status}</span></button>`).join('')}</div>
      <a class="bp" href="#" aria-live="polite"><div class="bp-h"><span>BOARDING PASS · FREE</span><span class="k"></span></div><div class="im"><img alt=""></div><div class="bp-b"><small>Destination</small><b></b><p></p><div class="bp-g"><div><small>Gate</small><br><span class="g"></span></div><div><small>Seat</small><br>ANY</div><div><small>Fare</small><br>$0</div></div><div class="bp-bar"></div><span class="bp-go">Board now →</span></div></a></div></main>`,
    init: r => {
      const A = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ&';
      r.querySelectorAll('.fl').forEach((f, n) => {
        const t = f.dataset.t; f.innerHTML = [...t].map(() => '<b> </b>').join('');
        [...f.children].forEach((b, k) => {
          const target = t[k]; let step = 0; const max = 4 + ((k + n) % 6);
          const tick = () => { step++; b.classList.remove('flip'); void b.offsetWidth; b.classList.add('flip'); b.textContent = step >= max ? target : A[(A.indexOf(target) + step * 7) % A.length]; if (step < max) setTimeout(tick, 70); };
          setTimeout(tick, 120 + k * 25 + n * 90);
        });
      });
      const bp = r.querySelector('.bp');
      const pick = i => { const p = P[i]; bp.href = p.href; bp.style.setProperty('--h', p.hue); bp.querySelector('.k').textContent = p.kind.toUpperCase(); bp.querySelector('img').src = p.img; bp.querySelector('.bp-b b').textContent = p.name; bp.querySelector('.bp-b p').textContent = p.line; bp.querySelector('.g').textContent = p.gate; r.querySelectorAll('.db-row[data-i]').forEach((x, j) => x.classList.toggle('on', j === i)); };
      r.querySelectorAll('.db-row[data-i]').forEach(x => x.onclick = () => pick(+x.dataset.i));
      const clk = r.querySelector('.db-clock'); const t = () => { clk.textContent = new Date().toTimeString().slice(0, 5); }; t(); setInterval(t, 10000);
      pick(0); r._pick = pick;
    },
  };

  /* W: solar system, products orbit the studio */
  C.orbit = {
    css: `body{background:radial-gradient(circle at 50% 45%,#1d1440,#05040c 65%);color:#fff;min-height:100vh;overflow-x:hidden}
body::before{content:"";position:fixed;inset:0;background-image:radial-gradient(1px 1px at 20% 30%,#fff,transparent),radial-gradient(1px 1px at 70% 80%,#fff,transparent),radial-gradient(1.5px 1.5px at 85% 20%,#fff,transparent),radial-gradient(1px 1px at 40% 70%,#fff,transparent),radial-gradient(1px 1px at 10% 85%,#fff,transparent),radial-gradient(1.5px 1.5px at 55% 12%,#fff,transparent);opacity:.7;pointer-events:none}
.ob{position:relative;max-width:1280px;margin:0 auto;padding:26px 28px 40px;display:grid;grid-template-columns:1fr 330px;gap:20px;align-items:center}
.ob-top{grid-column:1/-1;display:flex;justify-content:space-between;align-items:baseline}.ob-top b{font-size:22px}.ob-top span{font-size:14px;color:#b6acd9}
.sys{--s:min(680px,56vw,calc(100vh - 110px));position:relative;width:var(--s);height:var(--s);margin:0 auto}
.sun{position:absolute;left:50%;top:50%;width:22%;height:22%;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff7c2,#ffcc33 45%,#ff7a18);box-shadow:0 0 60px #ffb21a,0 0 140px rgba(255,140,30,.5);display:grid;place-items:center;text-align:center;color:#3a1d00;font-weight:800;font-size:clamp(11px,1.3vw,17px);line-height:1.1}
.ring{position:absolute;left:50%;top:50%;border-radius:50%;border:1px dashed rgba(255,255,255,.22);transform:translate(-50%,-50%);animation:orb var(--d) linear infinite}
.ring>i{display:none;position:absolute;top:-14px;left:50%;transform:translateX(-50%);font-style:normal;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#b6acd9;background:#0b0820;padding:0 6px}
.sys:hover .ring,.sys:hover .pl{animation-play-state:paused}
@keyframes orb{to{transform:translate(-50%,-50%) rotate(360deg)}}
.pl{position:absolute;width:var(--z);height:var(--z);margin:calc(var(--z)/-2);border-radius:50%;padding:0;border:3px solid var(--h);background:#000;cursor:pointer;animation:counter var(--d) linear infinite;box-shadow:0 0 24px color-mix(in srgb,var(--h) 60%,transparent)}
.pl img{width:100%;height:100%;object-fit:cover;object-position:left top;border-radius:50%}
.pl span{position:absolute;top:100%;left:50%;transform:translateX(-50%);margin-top:6px;white-space:nowrap;font:700 13px CreatecoShell,Arial;color:#fff;text-shadow:0 1px 4px #000}
.pl.on{outline:3px solid #fff;outline-offset:4px}
@keyframes counter{to{rotate:-360deg}}
.ob-card{background:rgba(20,14,48,.85);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.14);border-radius:20px;padding:18px;text-decoration:none;display:block}
.ob-card small{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--h)}.ob-card h2{margin:6px 0 8px;font-size:30px;letter-spacing:-.03em}.ob-card p{margin:0 0 14px;color:#cfc8ea;line-height:1.5}
.ob-card .im{aspect-ratio:16/10;border-radius:12px;overflow:hidden;margin-bottom:14px}.ob-card img{width:100%;height:100%;object-fit:cover;object-position:left top}.ob-card em{font-style:normal;font-weight:800;color:var(--h)}
@media(max-width:900px){.ob{grid-template-columns:1fr;padding:18px 12px 36px}.ob-top span{display:none}.sys{--s:92vw;margin:20px auto 30px}.pl span{font-size:11px}.ring>i{display:none}.sun{font-size:9px}}`,
    html: () => {
      const rings = [{ k: 'Make', r: 46, d: 60 }, { k: 'Connect', r: 70, d: 90 }, { k: 'Explore', r: 94, d: 130 }];
      return `<main class="ob"><div class="ob-top"><b>thecreatingco.</b><span>Everything orbits what you make · hover to pause, tap a planet</span></div>
      <div class="sys">${rings.map((g, gi) => `<div class="ring" style="width:${g.r}%;height:${g.r}%;--d:${g.d}s"><i>${g.k}</i>${P.filter(p => p.kind === g.k).map((p, j) => { const i = P.indexOf(p); const a = (j * 180 + gi * 50) * Math.PI / 180; const x = 50 + 50 * Math.cos(a), y = 50 + 50 * Math.sin(a); return `<button type="button" class="pl" data-i="${i}" style="left:${x}%;top:${y}%;--h:${p.hue};--z:calc(var(--s) * ${0.1 + gi * 0.012});--d:${g.d}s"><img src="${p.img}" alt=""><span>${esc(p.name)}</span></button>`; }).join('')}</div>`).join('')}
      <div class="sun">thecreatingco.<br>what you make</div></div>
      <a class="ob-card" href="#" aria-live="polite"><div class="im"><img alt=""></div><small></small><h2></h2><p></p><em>Land here →</em></a></main>`;
    },
    init: r => {
      const card = r.querySelector('.ob-card');
      const pick = i => { const p = P[i]; card.href = p.href; card.style.setProperty('--h', p.hue); card.querySelector('img').src = p.img; card.querySelector('small').textContent = p.kind + ' orbit'; card.querySelector('h2').textContent = p.name; card.querySelector('p').textContent = p.line; r.querySelectorAll('.pl').forEach(b => b.classList.toggle('on', +b.dataset.i === i)); };
      r.querySelectorAll('.pl').forEach(b => b.onclick = () => pick(+b.dataset.i));
      pick(2); r._pick = pick;
    },
  };

  /* X: building cross-section with an elevator */
  C.building = {
    css: `body{background:linear-gradient(#bfe3ff,#eef8ff);color:#1d1d1d;min-height:100vh;overflow-x:hidden}
.bd{max-width:1180px;margin:0 auto;padding:84px 24px 0;display:grid;grid-template-columns:260px 1fr;gap:30px;align-items:end}
.bd-side{align-self:start;position:sticky;top:24px}.bd-side h1{margin:0 0 8px;font-size:40px;letter-spacing:-.04em;line-height:1}.bd-side p{margin:0 0 18px;color:#444;line-height:1.5}
.bd-panel{background:#2b2b2b;border-radius:18px;padding:16px;display:grid;grid-template-columns:repeat(2,1fr);gap:10px;box-shadow:inset 0 0 0 4px #555}
.bd-panel button{aspect-ratio:1;border-radius:50%;border:3px solid #888;background:#3a3a3a;color:#ddd;font:800 18px CreatecoShell,Arial;cursor:pointer;display:grid;place-items:center;line-height:1}.bd-panel button small{display:block;font-size:9px;font-weight:600;letter-spacing:.06em}
.bd-panel button.on{background:#ffcf33;color:#2b2b2b;border-color:#fff;box-shadow:0 0 18px #ffcf33}
.bd-disp{grid-column:1/-1;background:#000;color:#ff5a36;font:700 26px ui-monospace,Menlo,monospace;text-align:center;border-radius:8px;padding:8px}
.tower{position:relative;background:#f4ede1;border:10px solid #3b3b3b;border-bottom:0;border-radius:6px 6px 0 0;display:grid;grid-template-columns:90px 1fr}
.tower::before{content:"thecreatingco.";position:absolute;top:-58px;left:50%;transform:translateX(-50%);background:#1d1d1d;color:#fff;font-weight:800;font-size:22px;padding:8px 20px;border-radius:8px}
.shaft{position:relative;background:repeating-linear-gradient(90deg,#d8d0c2 0 2px,transparent 2px 30px),#ccc3b4;border-right:8px solid #3b3b3b}
.car{position:absolute;left:8px;right:8px;height:calc(100% / 6 - 16px);background:#ffcf33;border-radius:6px;box-shadow:inset 0 0 0 4px #c99a00;transition:top 1.1s cubic-bezier(.6,0,.3,1);display:grid;place-items:center;font-size:30px}
.floors{display:flex;flex-direction:column}
.fl{display:grid;grid-template-columns:200px 1fr auto;gap:18px;align-items:center;height:118px;padding:12px 18px;border-bottom:8px solid #3b3b3b;text-decoration:none;position:relative;transition:background .4s}
.fl .win{height:100%;border-radius:4px;overflow:hidden;border:5px solid #6d5c48;box-shadow:inset 0 0 0 3px #a68c6d}.fl img{width:100%;height:100%;object-fit:cover;object-position:left top;filter:saturate(.7) brightness(.9);transition:filter .4s}
.fl b{display:block;font-size:20px}.fl small{display:block;font-size:13px;color:#666;line-height:1.4;max-width:46ch}.fl em{font-style:normal;font-weight:800;font-size:13px;padding:6px 10px;border-radius:999px;background:#1d1d1d;color:#fff;opacity:0;transition:opacity .3s}
.fl .no{position:absolute;left:-52px;font:800 14px ui-monospace,monospace;color:#888}
.fl.on{background:color-mix(in srgb,var(--h) 45%,#fff8ec)}.fl.on img{filter:none}.fl.on em{opacity:1}
.ground{grid-column:1/-1;height:220px;border-image:linear-gradient(#5d8f4e 0 18px,#cfe8c6 18px) fill 0//0 100vw;margin:-30px -24px 0;}
@media(max-width:860px){.bd{grid-template-columns:1fr;padding:16px 12px 0;gap:70px}.bd-side{position:static}.bd-side h1{font-size:30px}.bd-panel{grid-template-columns:repeat(6,1fr);padding:10px;gap:6px}.bd-panel button{font-size:14px}.bd-panel button small{display:none}.tower{grid-template-columns:44px 1fr;border-width:6px}.car{font-size:16px;left:4px;right:4px}.fl{grid-template-columns:96px 1fr;height:104px;gap:10px;padding:10px}.fl small{font-size:12px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.fl b{font-size:16px}.fl em{display:none}.ground{margin:-70px -12px 0}}`,
    html: () => {
      const order = [5, 4, 3, 2, 1, 0];
      return `<main class="bd"><div class="bd-side"><h1>One building, six floors.</h1><p>Everything we make lives here. Press a floor and take the lift.</p>
      <div class="bd-panel"><div class="bd-disp">G</div>${order.map(i => `<button type="button" data-i="${i}" aria-label="Floor ${i + 1}: ${esc(P[i].name)}">${i + 1}<small>${esc(P[i].room)}</small></button>`).join('')}</div></div>
      <div class="tower"><div class="shaft"><div class="car" aria-hidden="true">🙂</div></div><div class="floors">${order.map(i => `<a class="fl" href="${P[i].href}" data-i="${i}" style="--h:${P[i].hue}"><span class="win"><img src="${P[i].img}" alt=""></span><span><b>${i + 1} · ${esc(P[i].name)}</b><small>${esc(P[i].line)}</small></span><em>Step out →</em></a>`).join('')}</div></div>
      <div class="ground"></div></main>`;
    },
    init: r => {
      const car = r.querySelector('.car'), disp = r.querySelector('.bd-disp');
      const go = i => { const row = 5 - i; car.style.top = `calc(${row} * 100% / 6 + 8px)`; disp.textContent = (i + 1) + ' ' + (P[i].kind === 'Make' ? '▲' : '▼'); r.querySelectorAll('.bd-panel button').forEach(b => b.classList.toggle('on', +b.dataset.i === i)); setTimeout(() => r.querySelectorAll('.fl').forEach(f => f.classList.toggle('on', +f.dataset.i === i)), 900); };
      r.querySelectorAll('.bd-panel button').forEach(b => b.onclick = () => go(+b.dataset.i));
      car.style.top = 'calc(5 * 100% / 6 + 8px)'; r._go = go;
    },
  };

  /* Y: sheet of postage stamps and an envelope */
  C.stamps = {
    css: `body{background:#efe6d2;color:#2a2116;min-height:100vh;background-image:radial-gradient(rgba(0,0,0,.04) 1px,transparent 1px);background-size:6px 6px}
.sp{max-width:1240px;margin:0 auto;padding:28px 28px 50px}
.sp-top{display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid #2a2116;padding-bottom:12px}.sp-top b{font-family:Georgia,serif;font-size:30px;font-style:italic}.sp-top span{font-size:14px;letter-spacing:.14em;text-transform:uppercase}
.sp-wrap{display:grid;grid-template-columns:1fr 420px;gap:34px;margin-top:28px;align-items:start}
.sheet{background:#fbf7ee;padding:22px;display:grid;grid-template-columns:repeat(3,1fr);gap:18px;box-shadow:0 18px 40px rgba(60,40,10,.18);border:1px solid #e0d5bd}
.stamp{--p:7px;position:relative;padding:12px;background:#fff;cursor:pointer;border:0;font:inherit;text-align:left;color:inherit;filter:drop-shadow(0 3px 4px rgba(0,0,0,.18));transition:transform .2s;
  -webkit-mask:radial-gradient(circle at center,transparent 4px,#000 4.5px) -7px -7px/14px 14px round,linear-gradient(#000,#000) center/calc(100% - 14px) calc(100% - 14px) no-repeat;mask:radial-gradient(circle at center,transparent 4px,#000 4.5px) -7px -7px/14px 14px round,linear-gradient(#000,#000) center/calc(100% - 14px) calc(100% - 14px) no-repeat}
.stamp:hover{transform:rotate(-2deg) scale(1.03)}.stamp.used{opacity:.35}
.stamp .in{display:block;border:2px solid var(--h);background:color-mix(in srgb,var(--h) 30%,#fff);padding:8px}
.stamp .im{display:block;aspect-ratio:4/3;overflow:hidden;filter:sepia(.25) saturate(1.2)}.stamp img{width:100%;height:100%;object-fit:cover;object-position:left top}
.stamp .cap{display:flex;justify-content:space-between;align-items:baseline;margin-top:8px;gap:6px}.stamp .cap b{font-family:Georgia,serif;font-size:16px;line-height:1.1}.stamp .cap i{font-style:normal;font-weight:800;font-size:13px;color:#b3261e;white-space:nowrap}
.stamp .ct{display:block;font-size:9px;letter-spacing:.2em;text-transform:uppercase;margin-top:4px;color:#6b5a40}
.env{position:relative;background:#f7f1e3;aspect-ratio:1.12;box-shadow:0 18px 40px rgba(60,40,10,.22);border:1px solid #dccfb3;padding:24px;overflow:hidden}
.env::before{content:"";position:absolute;left:0;right:0;top:0;height:8px;background:repeating-linear-gradient(135deg,#c0392b 0 14px,#f7f1e3 14px 22px,#2c5aa0 22px 36px,#f7f1e3 36px 44px)}
.env-slot{position:absolute;right:22px;top:26px;width:120px;min-height:120px;border:2px dashed #b8a98a;display:grid;place-items:center;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#8d7c5c;text-align:center;padding:6px}
.env-slot img{width:100%;aspect-ratio:4/3;object-fit:cover;object-position:left top;border:4px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.25);animation:stick .35s cubic-bezier(.3,1.6,.5,1)}
@keyframes stick{from{transform:scale(1.6) rotate(-14deg);opacity:0}}
.pm{position:absolute;right:96px;top:70px;width:110px;height:110px;border:3px solid rgba(30,40,90,.55);border-radius:50%;display:grid;place-items:center;text-align:center;font:800 11px/1.2 ui-monospace,monospace;color:rgba(30,40,90,.65);transform:rotate(-14deg);pointer-events:none}
.pm::after{content:"";position:absolute;left:100%;top:30%;width:120px;height:44px;background:repeating-linear-gradient(transparent 0 8px,rgba(30,40,90,.5) 8px 10px);border-radius:40%}
.env-to{position:absolute;left:34px;bottom:30px;right:34px;font-family:Georgia,serif}.env-to small{font-family:CreatecoShell,Arial;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#8d7c5c}.env-to b{display:block;font-size:26px;margin:4px 0}.env-to p{margin:0 0 10px;font-size:15px;line-height:1.45;color:#4d4130;max-width:30ch}
.env-to a{display:inline-block;font-family:CreatecoShell,Arial;font-weight:800;background:#2a2116;color:#fbf7ee;text-decoration:none;padding:10px 16px;border-radius:999px}
.sp-note{font-size:14px;color:#6b5a40;margin:14px 2px 0}
@media(max-width:900px){.sp{padding:18px 12px 36px}.sp-top span{display:none}.sp-wrap{grid-template-columns:1fr}.sheet{grid-template-columns:repeat(2,1fr);padding:12px;gap:10px}.stamp{padding:10px}.stamp .cap b{font-size:13px}.stamp .cap i{font-size:11px}.env{aspect-ratio:auto;min-height:270px;padding:18px;order:-1}.stamp .ct{display:none}.env-slot{width:90px;min-height:90px;right:14px}.pm{right:70px;width:84px;height:84px;font-size:9px}.env-to{left:18px;right:18px;bottom:18px}.env-to b{font-size:22px}}`,
    html: () => `<main class="sp"><div class="sp-top"><b>The creating co. post</b><span>First-class · every stamp is free</span></div>
      <div class="sp-wrap"><div><div class="sheet">${P.map((p, i) => `<button type="button" class="stamp" data-i="${i}" style="--h:${p.hue}"><span class="in"><span class="im"><img src="${p.img}" alt=""></span><span class="cap"><b>${esc(p.name)}</b><i>FREE</i></span><span class="ct">thecreatingco · ${p.kind}</span></span></button>`).join('')}</div><p class="sp-note">Peel a stamp and put it on the envelope to see where it takes you.</p></div>
      <div class="env" aria-live="polite"><div class="env-slot">Place stamp here</div><div class="pm">THECREATINGCO<br>★ 2026 ★<br>POST</div><div class="env-to"><small>Deliver to</small><b>You</b><p>Pick a stamp from the sheet.</p><a href="#" hidden>Open it →</a></div></div></div></main>`,
    init: r => {
      const slot = r.querySelector('.env-slot'), to = r.querySelector('.env-to');
      const post = i => { const p = P[i]; slot.innerHTML = `<img src="${p.img}" alt="">`; slot.style.borderColor = 'transparent'; to.querySelector('small').textContent = 'Delivering you to · ' + p.kind; to.querySelector('b').textContent = p.name; to.querySelector('p').textContent = p.line; const a = to.querySelector('a'); a.hidden = false; a.href = p.href; r.querySelectorAll('.stamp').forEach(s => s.classList.toggle('used', +s.dataset.i === i)); };
      r.querySelectorAll('.stamp').forEach(s => s.onclick = () => post(+s.dataset.i));
      r._post = post;
    },
  };

  window.tccConcept5 = name => {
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
