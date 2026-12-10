// More style directions for the homepage overview. Preview only: run on https://thecreatingco.com/
// window.tccOverview('bento' | 'index' | 'rail' | 'navbar') swaps the overview block under the hero.
(() => {
  const items = [
    { id: 'suite', tag: 'Studios for 3D, images, music and video', kind: 'Create', name: 'Momentium Suite', short: 'Suite', line: 'Four studios for one idea: 3D in Form, images in Luma, music in StemDeck, video in ScenePilot.', href: '/suite/', cta: 'Explore the suite', img: '/assets/verified-starters/luma.jpg', icons: ['form', 'luma', 'stemdeck'], color: '#e4ff6b' },
    { id: 'apps', tag: 'Focused web tools and Mac apps', kind: 'Create', name: 'Apps & tools', short: 'Apps', line: 'Focused web tools and Mac apps like Captions, Split, Glyph and Reclaim.', href: '/tools/', cta: 'Browse all apps', img: '/assets/reclaim/mac-smart-scan.png', icons: ['captions', 'split', 'glyph-studio', 'reclaim'], color: '#dfeaff' },
    { id: 'circle', tag: 'Community for makers', kind: 'Connect', name: 'The Circle', short: 'Circle', line: 'Our community. Share what you make and find people who like what you like.', href: '/community/network', cta: 'Join The Circle', img: '/start/media/circle-20261012.png', color: '#e9f6c8' },
    { id: 'now', tag: 'Group chat and video rooms', kind: 'Connect', name: 'NOW Messenger', short: 'NOW', line: 'Group chat rooms with video calls, private messages and PictoChat.', href: '/products/now/', cta: 'See NOW Messenger', img: '/start/media/now-20261012.png', color: '#ece4ff' },
    { id: 'hole', tag: 'A browser for curiosity', kind: 'Discover', name: 'HOLE', short: 'HOLE', line: 'A web browser for curiosity. Follow related ideas and save them in Trails.', href: '/products/hole/', cta: 'Meet HOLE', img: '/start/media/hole-20261012.png', color: '#ffe6d6' },
    { id: 'store', tag: 'Apps and digital products', kind: 'Shop', name: 'Momentous', short: 'Store', line: 'Our store for apps, digital products and independent shops.', href: 'https://momentous-store.netlify.app/', cta: 'Visit the store', img: '/start/media/store-charts.jpg', color: '#fff1b8' },
  ];
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const logo = n => `<img src="/assets/app-logos/${n}.svg" alt="" width="28" height="28">`;

  const views = {
    // 1. Bento: one large Suite tile with a picture, colour-coded tiles for the rest.
    bento: () => `<div class="v-head"><h2>Everything at thecreatingco</h2><a href="/tools/">See all apps ›</a></div>
      <ul class="v-bento">${items.map((t, i) => `<li class="b b-${t.id}" style="--c:${t.color}">
        ${i < 1 || t.id === 'circle' ? `<img class="b-img" src="${t.img}" alt="" loading="lazy">` : ''}
        <div class="b-copy"><span class="b-kind">${t.kind}</span><h3>${esc(t.name)}</h3><p>${esc(t.line)}</p>
        <a href="${t.href}">${esc(t.cta)} ›</a></div></li>`).join('')}</ul>`,
    // 2. Index: an editorial table of contents with big type, grouped by what you want to do.
    index: () => `<div class="v-index"><div class="i-side"><p class="i-eyebrow">Overview</p><h2>Make, connect and discover in one place.</h2><a href="/tools/">See all apps ›</a></div>
      <ol>${items.map((t, i) => `<li><a href="${t.href}"><span class="i-n">0${i + 1}</span><span class="i-name">${esc(t.name)}</span><span class="i-line">${esc(t.line)}</span><span class="i-kind">${t.kind}</span><span class="i-go" aria-hidden="true">→</span></a></li>`).join('')}</ol></div>`,
    // 3. Rail: dark band with picture cards you swipe through; category chips filter the rail.
    rail: () => `<div class="v-rail"><div class="r-top"><h2>What's inside</h2><div class="r-chips" role="group" aria-label="Filter">${['All', 'Create', 'Connect', 'Discover', 'Shop'].map((k, i) => `<button type="button" aria-pressed="${i === 0}" data-k="${k}">${k}</button>`).join('')}</div></div>
      <ul class="r-list">${items.map(t => `<li data-k="${t.kind}"><a href="${t.href}"><span class="r-shot"><img src="${t.img}" alt="" loading="lazy"></span><span class="r-kind">${t.kind}</span><strong>${esc(t.name)}</strong><span class="r-line">${esc(t.line)}</span></a></li>`).join('')}</ul></div>`,
    // 4. Nav bar: the lightest option. One row of labelled pills right under the hero.
    navbar: () => `<nav class="v-nav" aria-label="Everything at thecreatingco"><span class="n-lead">Jump to</span><ul>${items.map(t => `<li><a href="${t.href}" style="--c:${t.color}"><b>${esc(t.name)}</b><small>${esc(t.tag)}</small></a></li>`).join('')}</ul></nav>`,
  };

  const css = `
.tcc-ov2{max-width:1232px;margin:28px auto 36px;padding:0 24px;box-sizing:content-box;font-family:CreatecoShell,Arial,sans-serif;color:#17142b;text-align:left}
.tcc-ov2 a{color:inherit}
.tcc-ov2 h2,.tcc-ov2 h3,.tcc-ov2 p{margin:0}
.v-head{display:flex;justify-content:space-between;align-items:baseline;margin:0 4px 14px}.v-head h2{font-size:22px}.v-head a{color:#3b2bd6!important;font-weight:600;text-decoration:none}
/* bento */
.v-bento{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(6,1fr);grid-auto-rows:minmax(150px,auto);gap:12px}
.b{position:relative;overflow:hidden;border-radius:24px;background:var(--c);display:flex;flex-direction:column;justify-content:flex-end}
.b{grid-column:span 2}
.b-suite{grid-column:span 3;grid-row:span 2;background:#17142b;color:#fff;min-height:330px}
.b-apps,.b-circle{grid-column:span 3}
.b-suite::before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(23,20,43,0) 30%,rgba(23,20,43,.92) 85%)}.b-suite .b-copy{z-index:2}
.b-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.b-suite .b-img{opacity:.8}.b-circle .b-img{left:auto;width:48%;object-position:left top;border-radius:14px 0 0 0;top:22px}
.b-copy{position:relative;padding:18px 20px;display:flex;flex-direction:column;gap:6px;max-width:30em}
.b-circle .b-copy{max-width:52%}
.b-kind{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.7}
.b h3{font-size:22px;line-height:1.1}.b-suite h3{font-size:40px}
.b p{font-size:15px;line-height:1.4;opacity:.85}
.b a{font-weight:650;text-decoration:none;margin-top:2px}.b a::after{content:"";position:absolute;inset:0}
.b:hover{filter:brightness(.98)}.b-suite:hover .b-img{opacity:.9}
@media (max-width:900px){.v-bento{grid-template-columns:repeat(2,1fr)}.b,.b-apps{grid-column:span 1}.b-suite,.b-circle{grid-column:span 2;grid-row:span 1;min-height:260px}}
@media (max-width:560px){.v-head h2{font-size:19px}.v-head a{font-size:14px;white-space:nowrap}.v-bento{grid-template-columns:1fr 1fr;gap:8px;grid-auto-rows:auto;grid-auto-flow:dense}.b{min-height:120px;border-radius:18px}.b p{display:none}.b,.b-apps{grid-column:span 1;min-height:110px}.b-suite,.b-circle{grid-column:span 2}.b-suite{min-height:220px}.b-suite p,.b-circle p{display:block}.b h3{font-size:18px}.b-suite h3{font-size:28px}.b-copy{padding:14px}.b-circle .b-img{display:none}.b-circle .b-copy{max-width:none}.b a{font-size:0}.b a::before{content:"›";font-size:20px}}
/* index */
.v-index{display:grid;grid-template-columns:minmax(220px,1fr) 2.4fr;gap:40px;padding:36px;border-radius:28px;background:#fffdf6;border:1px solid #ebe6d6}
.i-eyebrow{font-size:13px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#5136b4;margin-bottom:10px!important}
.i-side h2{font-size:34px;line-height:1.08;letter-spacing:-.02em;margin-bottom:18px}.i-side a{color:#5136b4!important;font-weight:600;text-decoration:none}
.v-index ol{list-style:none;margin:0;padding:0;border-top:1px solid #17142b}
.v-index li a{display:grid;grid-template-columns:44px 210px 1fr 90px 24px;align-items:baseline;gap:16px;padding:16px 4px;border-bottom:1px solid #d9d3c2;text-decoration:none;transition:background .15s,padding .15s}
.v-index li a:hover{background:#f3efff;padding-left:12px}
.i-n{font-size:13px;color:#8a84a3;font-variant-numeric:tabular-nums}.i-name{font-size:24px;font-weight:700;letter-spacing:-.01em}.i-line{font-size:15px;color:#4a4566;line-height:1.4}.i-kind{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5136b4}.i-go{font-size:20px;color:#5136b4}
@media (max-width:900px){.v-index{grid-template-columns:1fr;gap:20px;padding:24px}.v-index li a{grid-template-columns:34px 1fr 24px}.i-line,.i-kind{grid-column:2}.i-go{grid-row:1;grid-column:3}}
@media (max-width:560px){.v-index{padding:20px 16px;border-radius:20px}.i-side h2{font-size:26px}.i-name{font-size:20px}.i-kind{display:none}.v-index li a{padding:12px 2px;gap:4px 10px}}
/* rail */
.v-rail{background:#17142b;color:#fff;border-radius:28px;padding:28px 0 28px 28px}
.r-top{display:flex;justify-content:space-between;align-items:center;gap:16px;padding-right:28px;margin-bottom:18px;flex-wrap:wrap}.r-top h2{font-size:28px}
.r-chips{display:flex;gap:8px;flex-wrap:wrap}.r-chips button{font:inherit;font-size:14px;font-weight:600;padding:8px 14px;min-height:40px;border-radius:999px;border:1px solid #4a4566;background:transparent;color:#fff;cursor:pointer}.r-chips button[aria-pressed=true]{background:#e4ff6b;color:#17142b;border-color:#e4ff6b}
.r-list{list-style:none;margin:0;padding:0 28px 6px 0;display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory}
.r-list li{flex:0 0 260px;scroll-snap-align:start}.r-list li[hidden]{display:none}
.r-list a{display:flex;flex-direction:column;gap:6px;text-decoration:none}
.r-shot{display:block;aspect-ratio:4/3;border-radius:18px;overflow:hidden;background:#2a2547;margin-bottom:6px}.r-shot img{width:100%;height:100%;object-fit:cover;object-position:left top;transition:transform .3s}
.r-list a:hover img{transform:scale(1.04)}
.r-kind{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#e4ff6b}.r-list strong{font-size:20px}.r-line{font-size:14px;line-height:1.4;color:#c9c4e3}
@media (max-width:560px){.v-rail{padding:20px 0 20px 16px;border-radius:20px}.r-top{padding-right:16px}.r-top h2{font-size:22px}.r-chips{flex-wrap:nowrap;overflow-x:auto;width:100%}.r-chips button{flex:0 0 auto;padding:6px 12px}.r-list li{flex-basis:72%}.r-list{padding-right:16px}}
/* navbar */
.v-nav{display:flex;align-items:center;gap:14px}
.n-lead{font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5136b4;white-space:nowrap}
.v-nav ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(6,1fr);gap:8px;flex:1}
.v-nav a{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;text-align:left;padding:12px 14px;border-radius:16px;background:var(--c);text-decoration:none;min-height:44px;transition:transform .15s}
.v-nav a:hover{transform:translateY(-2px)}.v-nav b{font-size:16px;white-space:nowrap}.v-nav small{font-size:13px;line-height:1.3;color:#4a4566}
@media (max-width:900px){.v-nav{flex-direction:column;align-items:flex-start}.v-nav ul{grid-template-columns:repeat(3,1fr);width:100%}}
@media (max-width:560px){.v-nav ul{display:flex;overflow-x:auto;gap:8px;padding-bottom:4px}.v-nav li{flex:0 0 auto}.v-nav a{padding:10px 14px}.v-nav small{display:none}}
@media (max-width:560px){.tcc-ov2{padding:0 16px;margin:20px auto 24px}}
@media (prefers-reduced-motion:reduce){.tcc-ov2 *{transition:none!important}}`;

  window.tccOverview = name => {
    document.querySelectorAll('.tcc-overview,.tcc-ov2').forEach(n => n.remove());
    if (!document.getElementById('tcc-ov2-css')) { const st = document.createElement('style'); st.id = 'tcc-ov2-css'; st.textContent = css; document.head.appendChild(st); }
    const s = document.createElement('section');
    s.className = 'tcc-ov2';
    s.setAttribute('aria-label', 'Everything at thecreatingco');
    s.innerHTML = views[name]();
    document.querySelector('main > .hero').after(s);
    s.querySelectorAll('.r-chips button').forEach(b => b.addEventListener('click', () => {
      s.querySelectorAll('.r-chips button').forEach(x => x.setAttribute('aria-pressed', x === b));
      s.querySelectorAll('.r-list li').forEach(li => { li.hidden = b.dataset.k !== 'All' && li.dataset.k !== b.dataset.k; });
    }));
    return s;
  };
})();
