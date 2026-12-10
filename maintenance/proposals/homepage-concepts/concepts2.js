// Four more whole-homepage concepts (J–M). Preview only.
// Run on https://thecreatingco.com/, then window.tccConcept2('type' | 'chat' | 'split' | 'search'). Reload to undo.
(() => {
  const P = [
    { id: 'suite', name: 'Momentium Suite', kind: 'make', word: 'MAKE', tag: 'Four creative studios', line: 'Shape it in Form, build its world in Luma, find its sound in StemDeck, bring it to life in ScenePilot.', href: '/suite/', img: '/assets/verified-starters/luma.jpg', hue: '#e4ff6b', keys: '3d design image music video studio form luma stemdeck scenepilot' },
    { id: 'apps', name: 'Apps & tools', kind: 'make', word: 'TOOLS', tag: 'Small tools, Mac apps', line: 'Captions, Split, Glyph, Reclaim and more focused tools. Free in public alpha.', href: '/tools/', img: '/assets/reclaim/mac-smart-scan.png', hue: '#9fd2ff', keys: 'captions split glyph font reclaim mac storage tools apps converter' },
    { id: 'circle', name: 'The Circle', kind: 'talk', word: 'SHARE', tag: 'Community', line: 'Share what you make, post tracks and links, and find people who like what you like.', href: '/community/network', img: '/start/media/circle-20261012.png', hue: '#c8f0a8', keys: 'community share post profile people music tracks' },
    { id: 'now', name: 'NOW Messenger', kind: 'talk', word: 'TALK', tag: 'Group chat', line: 'Rooms for a little while or the long run, with video chat and PictoChat.', href: '/products/now/', img: '/start/media/now-20261012.png', hue: '#cdb8ff', keys: 'chat message rooms video pictochat friends group' },
    { id: 'hole', name: 'HOLE', kind: 'explore', word: 'WANDER', tag: 'Curious browser', line: 'Search the web, follow related ideas and keep what you find in Trails.', href: '/products/hole/', img: '/start/media/hole-20261012.png', hue: '#ffb995', keys: 'browser search web explore trails ideas research' },
    { id: 'store', name: 'Momentous', kind: 'explore', word: 'SHOP', tag: 'The store', line: 'Apps, digital products and independent shops. Browse the charts or list your own.', href: 'https://momentous-store.netlify.app/', img: '/start/media/store-charts.jpg', hue: '#ffe27a', keys: 'store shop buy sell products charts listing' },
  ];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const base = `@font-face{font-family:CreatecoShell;src:url(/assets/form-origin/geist-98bbbccb.woff2) format("woff2");font-weight:100 900;font-display:swap}
*{box-sizing:border-box}html,body{margin:0}body{font-family:CreatecoShell,Arial,sans-serif;-webkit-font-smoothing:antialiased}a{color:inherit}img{display:block;max-width:100%}
.mini-nav{display:flex;align-items:center;justify-content:space-between;padding:20px 32px}.mini-nav b{font-size:22px;letter-spacing:-.02em}.mini-nav nav{display:flex;gap:22px;font-size:15px}.mini-nav nav a{text-decoration:none;opacity:.8}
@media(max-width:640px){.mini-nav{padding:16px 18px}.mini-nav nav{display:none}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;
  const nav = (dot = '#5136b4') => `<header class="mini-nav"><b>thecreatingco<span style="color:${dot}">.</span></b><nav><a href="/tools/">Tools</a><a href="/learn/">Learn</a><a href="/community/network">Community</a><a href="/about/">About</a></nav></header>`;
  const C = {};

  // J. GIANT TYPE: six huge verbs fill the page; hover one and its product appears beside the cursor.
  C.type = {
    css: `body{background:#e4ff6b;color:#111}
.ty{padding:0 32px 40px}
.ty-intro{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;border-bottom:3px solid #111;padding:6px 0 14px;font-size:17px;font-weight:600}
.ty ol{list-style:none;margin:0;padding:0}
.ty li a{position:relative;display:flex;align-items:baseline;justify-content:space-between;gap:20px;border-bottom:3px solid #111;text-decoration:none;padding:4px 0}
.ty .w{font-size:clamp(56px,11.5vw,170px);font-weight:900;letter-spacing:-.055em;line-height:.9;transition:transform .25s,color .25s}
.ty .m{text-align:right;font-size:16px;line-height:1.35;max-width:280px}.ty .m b{display:block;font-size:20px}
.ty li a:hover .w{transform:translateX(24px);color:#5136b4}
.ty-peek{position:fixed;width:340px;aspect-ratio:4/3;border:3px solid #111;border-radius:14px;overflow:hidden;pointer-events:none;opacity:0;transform:translate(-50%,-50%) rotate(-4deg) scale(.9);transition:opacity .2s,transform .2s;z-index:5;box-shadow:12px 12px 0 #111}
.ty-peek.on{opacity:1;transform:translate(-50%,-50%) rotate(-4deg) scale(1)}.ty-peek img{width:100%;height:100%;object-fit:cover;object-position:left top}
@media(max-width:760px){.ty{padding:0 18px 30px}.ty-intro{flex-direction:column;align-items:flex-start;font-size:15px}.ty li a{flex-direction:column;gap:2px;padding:8px 0 10px}.ty .m{text-align:left;max-width:none;font-size:14px}.ty .m b{display:inline;font-size:16px;margin-right:6px}.ty-peek{display:none}.ty .w{font-size:18vw}}`,
    html: () => `${nav('#111')}<main class="ty"><div class="ty-intro"><span>thecreatingco is six things. Pick a verb.</span><span>Free · public alpha</span></div>
      <ol>${P.map(p => `<li><a href="${p.href}" data-img="${p.img}"><span class="w">${p.word}</span><span class="m"><b>${esc(p.name)}</b>${esc(p.line)}</span></a></li>`).join('')}</ol>
      <div class="ty-peek" aria-hidden="true"><img alt=""></div></main>`,
    init: r => {
      const peek = r.querySelector('.ty-peek'), im = peek.querySelector('img');
      r.querySelectorAll('.ty li a').forEach(a => {
        a.addEventListener('mouseenter', () => { im.src = a.dataset.img; peek.classList.add('on'); });
        a.addEventListener('mouseleave', () => peek.classList.remove('on'));
        a.addEventListener('mousemove', e => { peek.style.left = e.clientX + 200 + 'px'; peek.style.top = e.clientY + 'px'; });
      });
    },
  };

  // K. CHAT: the homepage is a friendly conversation; tap a reply and it answers with the right places.
  C.chat = {
    css: `body{background:#f3f0ff;color:#16131f}
.ch{max-width:760px;margin:0 auto;padding:10px 20px 60px}
.ch-head{display:flex;align-items:center;gap:12px;padding:14px 0 18px;border-bottom:1px solid #ddd6f5;margin-bottom:22px}
.ch-av{width:46px;height:46px;border-radius:50%;background:#16131f;color:#e4ff6b;display:grid;place-items:center;font-weight:800}
.ch-head b{display:block;font-size:17px}.ch-head small{color:#2f9e44;font-size:13px}
.ch-log{display:flex;flex-direction:column;gap:10px}
.bub{max-width:80%;padding:14px 18px;border-radius:22px;font-size:18px;line-height:1.45;animation:pop .35s both}
.bub.them{background:#fff;border-bottom-left-radius:6px;box-shadow:0 2px 0 #e3dcfb}.bub.me{align-self:flex-end;background:#5136b4;color:#fff;border-bottom-right-radius:6px}
.bub h1{font-size:30px;line-height:1.1;letter-spacing:-.02em;margin:0 0 4px}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:92%;animation:pop .35s .1s both}
.cards a{display:block;background:#fff;border-radius:18px;overflow:hidden;text-decoration:none;box-shadow:0 2px 0 #e3dcfb;transition:transform .15s}.cards a:hover{transform:translateY(-3px)}
.cards .im{height:130px;overflow:hidden;border-bottom:4px solid var(--h)}.cards img{width:100%;height:100%;object-fit:cover;object-position:left top}
.cards .t{padding:12px 14px 14px}.cards b{display:block;font-size:17px}.cards span{font-size:14px;color:#5d5874;line-height:1.4}
.ch-replies{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;margin-top:18px}
.ch-replies button{font:inherit;font-size:16px;font-weight:600;padding:12px 18px;border-radius:999px;border:2px solid #5136b4;background:#fff;color:#5136b4;cursor:pointer}.ch-replies button:hover{background:#5136b4;color:#fff}
.typing{display:inline-flex;gap:4px}.typing i{width:7px;height:7px;border-radius:50%;background:#a59cc9;animation:blink 1s infinite}.typing i:nth-child(2){animation-delay:.15s}.typing i:nth-child(3){animation-delay:.3s}
@keyframes pop{from{opacity:0;transform:translateY(10px) scale(.98)}}@keyframes blink{50%{opacity:.3}}
@media(max-width:600px){.bub{max-width:90%;font-size:16px}.bub h1{font-size:24px}.cards{grid-template-columns:1fr;max-width:100%}.cards .im{height:150px}}`,
    html: () => `${nav()}<main class="ch"><div class="ch-head"><span class="ch-av">tc.</span><span><b>thecreatingco</b><small>● Here to help you find your way</small></span></div>
      <div class="ch-log" aria-live="polite"><div class="bub them"><h1>Hey! 👋</h1>We make creative tools, a community, a group chat, a curious web browser and a store.</div><div class="bub them">What brings you here today?</div></div>
      <div class="ch-replies"></div></main>`,
    init: r => {
      const log = r.querySelector('.ch-log'), rep = r.querySelector('.ch-replies');
      const opts = [['I want to make something', 'make', 'Nice. These are where people make things:'], ['I want to find my people', 'talk', 'Love that. This is where the people are:'], ['I just want to explore', 'explore', 'Same. Start wandering here:'], ['Show me everything', 'all', 'Here is the whole lot:']];
      const card = p => `<a href="${p.href}" style="--h:${p.hue}"><div class="im"><img src="${p.img}" alt=""></div><div class="t"><b>${esc(p.name)}</b><span>${esc(p.line)}</span></div></a>`;
      const ask = () => { rep.innerHTML = opts.map((o, i) => `<button type="button" data-i="${i}">${o[0]}</button>`).join(''); rep.querySelectorAll('button').forEach(b => b.onclick = () => answer(opts[b.dataset.i])); };
      const answer = ([q, k, a]) => {
        rep.innerHTML = '';
        log.insertAdjacentHTML('beforeend', `<div class="bub me">${q}</div><div class="bub them typing-b"><span class="typing"><i></i><i></i><i></i></span></div>`);
        setTimeout(() => {
          log.querySelector('.typing-b').remove();
          log.insertAdjacentHTML('beforeend', `<div class="bub them">${a}</div><div class="cards">${P.filter(p => k === 'all' || p.kind === k).map(card).join('')}</div><div class="bub them">Anything else?</div>`);
          ask();
        }, 700);
      };
      ask();
      r._answer = i => answer(opts[i]);
    },
  };

  // L. SPLIT: the page is cut into colour fields by purpose: Create | Connect, with Discover underneath.
  C.split = {
    css: `body{background:#111;color:#111}
.sp{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:auto auto;min-height:100vh}
.sp-f{position:relative;padding:28px 36px 36px;display:flex;flex-direction:column;gap:18px;overflow:hidden}
.sp-make{background:#e4ff6b}.sp-talk{background:#b9a4ff}.sp-find{grid-column:span 2;background:#ff9a6b;display:grid;grid-template-columns:auto 1fr 1fr;align-items:center;gap:28px}
.sp-f h2{margin:0;font-size:clamp(56px,8vw,128px);line-height:.85;letter-spacing:-.06em;font-weight:900}
.sp-f .sub{font-size:18px;font-weight:600;max-width:30ch;margin:0}
.sp-top{display:flex;justify-content:space-between;align-items:center;font-weight:700}.sp-top nav{display:flex;gap:18px;font-size:15px}.sp-top a{text-decoration:none}
.sp-items{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:auto}
.sp-it{display:block;background:#111;color:#fff;border-radius:22px;overflow:hidden;text-decoration:none;transition:transform .2s}.sp-it:hover{transform:rotate(-1.5deg) scale(1.02)}
.sp-it .im{height:170px;overflow:hidden}.sp-it img{width:100%;height:100%;object-fit:cover;object-position:left top;opacity:.92}
.sp-it .t{padding:14px 16px 16px}.sp-it b{display:block;font-size:20px}.sp-it span{font-size:14px;line-height:1.4;color:#cfcfcf}
.sp-find .sp-it{display:grid;grid-template-columns:150px 1fr;align-items:center}.sp-find .sp-it .im{height:110px}
@media(max-width:860px){.sp{grid-template-columns:1fr}.sp-find{grid-column:auto;grid-template-columns:1fr}.sp-f{padding:22px 18px 26px}.sp-items{grid-template-columns:1fr}.sp-it .im{height:150px}.sp-top nav{display:none}.sp-find .sp-it{grid-template-columns:110px 1fr}}`,
    html: () => {
      const it = p => `<a class="sp-it" href="${p.href}"><div class="im"><img src="${p.img}" alt=""></div><div class="t"><b>${esc(p.name)}</b><span>${esc(p.line)}</span></div></a>`;
      return `<main class="sp"><section class="sp-f sp-make"><div class="sp-top"><b>thecreatingco.</b><nav><a href="/tools/">Tools</a><a href="/learn/">Learn</a></nav></div><h2>Create.</h2><p class="sub">Studios and focused tools for 3D, images, music and video.</p><div class="sp-items">${P.filter(p => p.kind === 'make').map(it).join('')}</div></section>
      <section class="sp-f sp-talk"><div class="sp-top"><span></span><nav><a href="/community/network">Community</a><a href="/about/">About</a></nav></div><h2>Connect.</h2><p class="sub">Show people what you're making and talk it through.</p><div class="sp-items">${P.filter(p => p.kind === 'talk').map(it).join('')}</div></section>
      <section class="sp-f sp-find"><div><h2>Discover.</h2><p class="sub">Wander the web, then find something worth opening.</p></div>${P.filter(p => p.kind === 'explore').map(it).join('')}</section></main>`;
    },
  };

  // M. SEARCH-FIRST: one big box. Type what you want to do and it suggests the right place; quick picks underneath.
  C.search = {
    css: `body{background:#0f0e17;color:#f4f2ff;min-height:100vh}
.se{max-width:860px;margin:0 auto;padding:6vh 24px 60px;text-align:center}
.se h1{font-size:clamp(38px,5.4vw,72px);letter-spacing:-.045em;line-height:1;margin:0 0 12px}.se h1 span{background:linear-gradient(90deg,#e4ff6b,#9fd2ff,#cdb8ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.se > p{font-size:18px;color:#a9a3c7;margin:0 0 30px}
.se-box{position:relative;text-align:left;background:#1b1a29;border:1px solid #34314c;border-radius:22px;box-shadow:0 30px 80px rgba(0,0,0,.5),0 0 0 6px rgba(205,184,255,.07)}
.se-box label{position:absolute;left:-999px}
.se-box input{width:100%;font:inherit;font-size:22px;color:#fff;background:transparent;border:0;outline:0;padding:24px 26px 22px 64px}
.se-box svg{position:absolute;left:24px;top:26px;width:24px;height:24px;stroke:#a9a3c7}
.se-box kbd{position:absolute;right:20px;top:24px;font:inherit;font-size:13px;color:#a9a3c7;border:1px solid #34314c;border-radius:8px;padding:4px 8px}
.se-res{list-style:none;margin:0;padding:8px;border-top:1px solid #2a283d}
.se-res a{display:grid;grid-template-columns:64px 1fr auto;align-items:center;gap:16px;padding:10px 12px;border-radius:14px;text-decoration:none}
.se-res a:hover,.se-res a.on{background:#2a2840}
.se-res .im{width:64px;height:46px;border-radius:9px;overflow:hidden;border:2px solid var(--h)}.se-res img{width:100%;height:100%;object-fit:cover;object-position:left top}
.se-res b{display:block;font-size:17px}.se-res span{font-size:14px;color:#a9a3c7}.se-res em{font-style:normal;font-size:13px;color:var(--h);font-weight:700;white-space:nowrap}
.se-quick{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:22px}
.se-quick button{font:inherit;font-size:15px;color:#f4f2ff;background:#1b1a29;border:1px solid #34314c;border-radius:999px;padding:10px 16px;cursor:pointer}.se-quick button:hover{border-color:#e4ff6b;color:#e4ff6b}
.se-none{padding:18px;color:#a9a3c7}
@media(max-width:600px){.se{padding-top:4vh}.se-box input{font-size:18px;padding:20px 18px 18px 52px}.se-box svg{left:18px;top:21px}.se-box kbd{display:none}.se-res a{grid-template-columns:52px 1fr;gap:12px}.se-res .im{width:52px;height:40px}.se-res em{display:none}}`,
    html: () => `${nav('#e4ff6b')}<main class="se"><h1>What do you want <span>to do?</span></h1><p>Make something, talk to people, or go explore. Type it and we'll point you there.</p>
      <div class="se-box"><svg viewBox="0 0 24 24" fill="none" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><label for="se-q">Search thecreatingco</label><input id="se-q" autocomplete="off" placeholder="Try “make music”"><kbd>⌘K</kbd><ul class="se-res"></ul></div>
      <div class="se-quick">${['make music', 'design in 3D', 'chat with friends', 'share my work', 'browse the web', 'free Mac apps'].map(q => `<button type="button">${q}</button>`).join('')}</div></main>`,
    init: r => {
      const q = r.querySelector('#se-q'), res = r.querySelector('.se-res');
      const syn = { music: 'stemdeck', edit: 'video', friends: 'chat', work: 'share', web: 'browser', free: 'apps', mac: 'mac', '3d': '3d', video: 'video' };
      const score = (p, s) => { const words = s.toLowerCase().split(/\s+/).filter(w => (w.length > 2 || w === '3d') && !['the', 'and', 'for', 'with', 'want'].includes(w)).map(w => syn[w] || w); const hay = (p.name + ' ' + p.tag + ' ' + p.line + ' ' + p.keys).toLowerCase(); return words.reduce((n, w) => n + (hay.includes(w) ? 1 : 0), 0); };
      const render = s => {
        const list = s ? P.map(p => [p, score(p, s)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).map(x => x[0]) : P;
        res.innerHTML = list.length ? list.map((p, i) => `<li><a href="${p.href}" class="${i === 0 && s ? 'on' : ''}" style="--h:${p.hue}"><span class="im"><img src="${p.img}" alt=""></span><span><b>${esc(p.name)}</b><span>${esc(p.line)}</span></span><em>${esc(p.tag)}</em></a></li>`).join('') : `<li class="se-none">Nothing yet. Try “music”, “chat” or “3D”.</li>`;
      };
      q.addEventListener('input', () => render(q.value.trim()));
      r.querySelectorAll('.se-quick button').forEach(b => b.onclick = () => { q.value = b.textContent; render(q.value); q.focus(); });
      render('');
    },
  };

  window.tccConcept2 = name => {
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
