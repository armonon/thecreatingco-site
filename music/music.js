// Music page vending machine: tap a slot or punch its code; the plugin drops into the tray with its download.
(() => {
  const vm = document.querySelector('[data-vm]');
  if (!vm) return;
  const slots = [...vm.querySelectorAll('.slot')];
  const disp = vm.querySelector('.disp'), msg = vm.querySelector('.msg'), tray = vm.querySelector('.vm-tray');
  const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let code = '', busy = false;

  const card = s => {
    const d = s.dataset, im = s.querySelector('.im').cloneNode(true);
    const act = d.dl ? `<a class="vm-dl" href="${esc(d.dl)}" download>${esc(d.dlLabel || 'Download')}</a>`
      : d.soon ? `<span class="vm-soon">${esc(d.soon)}</span>` : '';
    const more = d.more ? `<a class="vm-more" href="${esc(d.more)}">${esc(d.moreLabel || 'Details')} →</a>` : '';
    const el = document.createElement('div');
    el.className = 'vm-card'; el.style.cssText = s.getAttribute('style') || '';
    el.innerHTML = `<div class="im-slot"></div><div><h3>${esc(d.name)}</h3><p>${esc(d.line)}</p>${d.meta ? `<p class="meta">${esc(d.meta)}</p>` : ''}</div><div class="acts">${act}${more}</div>`;
    el.querySelector('.im-slot').replaceWith(im);
    return el;
  };

  const vend = s => {
    if (busy) return;
    const d = s.dataset; disp.textContent = d.code;
    if (d.empty) {
      msg.textContent = 'Sold out. Restocking soon.';
      s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake');
      return;
    }
    busy = true; msg.textContent = 'Vending ' + d.name + '…';
    const land = () => {
      tray.replaceChildren(card(s)); msg.textContent = 'Enjoy! Grab another?';
      s.classList.remove('drop'); busy = false;
    };
    if (reduce) return land();
    s.classList.remove('drop'); void s.offsetWidth; s.classList.add('drop');
    setTimeout(land, 700);
  };

  slots.forEach(s => {
    if (s.dataset.empty) { s.tabIndex = 0; s.setAttribute('role', 'button'); }
    s.addEventListener('click', e => { e.preventDefault(); vend(s); });
    s.addEventListener('keydown', e => { if (s.dataset.empty && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); vend(s); } });
  });
  vm.querySelectorAll('.vm-keys button').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.k;
    if (k === 'del') code = '';
    else if (k === 'rand') { const ok = slots.filter(s => !s.dataset.empty); code = ''; return vend(ok[Math.floor(Math.random() * ok.length)]); }
    else code = /[AB]/.test(k) ? k : (code.slice(0, 1) + k);
    disp.textContent = code || '--';
    const hit = slots.find(s => s.dataset.code === code);
    if (hit) { code = ''; vend(hit); }
    else if (code.length === 2) { msg.textContent = 'No slot ' + code + '. Try A1 to B2.'; code = ''; }
  }));
})();
