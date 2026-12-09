// Proposal overlay for the homepage: overview tiles under the hero + plain labels on each section.
// Run on https://thecreatingco.com/ (e.g. pasted in devtools) to preview. Not published anywhere.
(() => {
  const L = p => `/assets/app-logos/${p}.svg`;
  const tiles = [
    { kind: 'Create', name: 'Momentium Suite', line: 'Four studios for one idea: 3D in Form, images in Luma, music in StemDeck, video in ScenePilot.', href: '/suite/', cta: 'Explore the suite', icons: ['form', 'luma', 'stemdeck'] },
    { kind: 'Create', name: 'Apps & tools', line: 'Focused web tools and Mac apps like Captions, Split, Glyph and Reclaim. Free in public alpha.', href: '/tools/', cta: 'Browse all apps', icons: ['captions', 'split', 'reclaim'] },
    { kind: 'Connect', name: 'The Circle', line: 'Our community. Share what you make, post tracks and links, find people who like what you like.', href: '/community/network', cta: 'Join The Circle' },
    { kind: 'Connect', name: 'NOW Messenger', line: 'Group chat rooms with video calls, private messages and PictoChat drawings.', href: '/products/now/', cta: 'See NOW Messenger' },
    { kind: 'Discover', name: 'HOLE', line: 'A web browser for curiosity. Search, follow related ideas and save what you find in Trails.', href: '/products/hole/', cta: 'Meet HOLE' },
    { kind: 'Shop', name: 'Momentous', line: 'Our store for apps, digital products and independent shops. Submit your own listing.', href: 'https://momentous-store.netlify.app/', cta: 'Visit the store' },
  ];
  const labels = {
    'THECREATINGCO MOMENTIUM SUITE': 'Creative studios for 3D, images, music and video',
    'APPS & TOOLS': 'Focused web tools and Mac apps',
    'THE CIRCLE': 'Community: profiles, posts and music sharing',
    'NOW MESSENGER': 'Group chat, video rooms and PictoChat',
    'HOLE': 'Web browser with saved Trails',
    'THE STORE': 'Momentous: apps and digital products',
  };
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const hero = document.querySelector('main > .hero');
  if (hero && !document.querySelector('.tcc-overview')) {
    const s = document.createElement('section');
    s.className = 'tcc-overview';
    s.setAttribute('aria-labelledby', 'tcc-overview-title');
    s.innerHTML = `<div class="tcc-overview__head"><h2 id="tcc-overview-title">Everything at thecreatingco</h2><a href="/tools/">See all apps ›</a></div>
      <ul class="tcc-overview__grid">${tiles.map(t => `<li class="tcc-tile">
        <span class="tcc-tile__kind">${t.kind}</span>
        ${t.icons ? `<span class="tcc-tile__icons" aria-hidden="true">${t.icons.map(i => `<img src="${L(i)}" alt="">`).join('')}</span>` : ''}
        <h3 class="tcc-tile__name">${esc(t.name)}</h3>
        <p class="tcc-tile__line">${esc(t.line)}</p>
        <a href="${t.href}">${esc(t.cta)} ›</a></li>`).join('')}</ul>`;
    hero.after(s);
  }
  document.querySelectorAll('.ecosystem .eyebrow').forEach(e => {
    const key = e.textContent.trim().toUpperCase();
    if (labels[key] && !e.querySelector('.tcc-plain')) {
      const span = document.createElement('span');
      span.className = 'tcc-plain';
      span.textContent = labels[key];
      e.appendChild(span);
    }
  });
})();
