{
  // Contact settings shared by every page.
  const CONFIG = { email: "indoafricaglobalconnect@gmail.com", whatsapp: "32497770163", phone: "+32 497 77 01 63", cin: "U70200TS2025PTC204901" };
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const WA_URL = CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}?text=` + encodeURIComponent("Hello IndoAfrica Global Connect, I'd like to talk about a project.") : '';

  /* split headings into words */
  $$('.sw').forEach(h => {
    let i = 0;
    const walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const frag = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(t => {
          if (!t) return;
          if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
          const w = document.createElement('span'); w.className = 'w';
          const s = document.createElement('span'); s.textContent = t; s.style.setProperty('--i', i++);
          w.appendChild(s); frag.appendChild(w);
        });
        c.replaceWith(frag);
      } else if (c.nodeType === 1) walk(c);
    });
    walk(h);
  });

  /* reveals */
  const io1 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io1.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rise, .sw').forEach(el => io1.observe(el));

  /* counters */
  if (!RM) {
    const io2 = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; io2.unobserve(e.target);
      const el = e.target, n = +el.dataset.n, t0 = performance.now();
      if (n < 4) return;
      const step = t => { const k = Math.min(1, (t - t0) / 1600); el.textContent = Math.round(n * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }));
    $$('[data-n]').forEach(el => io2.observe(el));
  }

  /* header, progress bar, chapter slide */
  const hdr = $('#hdr'), bar = $('#bar'), chaps = $$('.chap'), orb = $('.phero .orb');
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = innerHeight, y = scrollY;
    bar.style.setProperty('--s', (y / Math.max(1, document.documentElement.scrollHeight - vh)).toFixed(4));
    hdr.classList.toggle('sc', y > 20);
    if (!RM) {
      chaps.forEach(c => { const r = c.getBoundingClientRect(); if (r.top > vh * 1.2 || r.bottom < 0) return; c.style.setProperty('--e', clamp((vh - r.top) / (vh * .55), 0, 1).toFixed(3)); });
      if (orb) orb.style.setProperty('--y', Math.min(y, vh).toFixed(0));
    }
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();

  /* menu */
  const menu = $('#menu');
  menu.addEventListener('click', () => { const o = hdr.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });
  $$('#links a').forEach(a => a.addEventListener('click', () => { hdr.classList.remove('open'); menu.setAttribute('aria-expanded', false); }));

  /* contact details */
  const wa = $('#wa');
  if (wa) { if (WA_URL) wa.href = WA_URL; else wa.remove(); }
  const cw = $('#cta-wa');
  if (cw) { if (WA_URL) { cw.href = WA_URL; cw.target = '_blank'; cw.rel = 'noopener'; } else cw.remove(); }
  if (CONFIG.cin && $('#cin')) $('#cin').textContent = 'CIN ' + CONFIG.cin;
  if ($('#yr')) $('#yr').textContent = new Date().getFullYear();
  if (CONFIG.email && $('#ft-mail')) { const a = document.createElement('a'); a.href = 'mailto:' + CONFIG.email; a.textContent = CONFIG.email; $('#ft-mail').appendChild(a); }
  const line = $('#ct-line');
  if (line) {
    if (CONFIG.email) { const a = document.createElement('a'); a.href = 'mailto:' + CONFIG.email; a.textContent = CONFIG.email; line.appendChild(a); }
    if (CONFIG.phone && WA_URL) { const w = document.createElement('a'); w.href = `https://wa.me/${CONFIG.whatsapp}`; w.target = '_blank'; w.rel = 'noopener'; w.textContent = 'WhatsApp ' + CONFIG.phone; line.appendChild(w); }
  }

  /* contact form */
  const f = $('#f');
  if (f) {
    const sel = $('#f-sector');
    sel.innerHTML = (window.SECTORS || []).map(s => `<option>${s}</option>`).join('') + '<option>Something else</option>';
    const want = location.hash.slice(1);
    const ok = $('#ok');
    f.addEventListener('submit', e => {
      e.preventDefault();
      const n = $('#f-name').value.trim(), m = $('#f-email').value.trim();
      ok.style.display = 'block';
      if (!n || !/^\S+@\S+\.\S+$/.test(m)) { ok.textContent = 'Please add your name and a valid email address.'; return; }
      const v = id => $(id).value.trim();
      const body = `Name: ${n}\nOrganisation: ${v('#f-org')}\nEmail: ${m}\nPhone: ${v('#f-phone')}\nBased in: ${v('#f-region')}\nSector: ${v('#f-sector')}\n\n${v('#f-msg')}`;
      location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('New enquiry from ' + n)}&body=${encodeURIComponent(body)}`;
      ok.textContent = `Thank you, ${n}. Your email app has opened with your message ready to send.`;
    });
  }

  /* services: jump bar highlights the cluster in view */
  const jump = $('#jump');
  if (jump) {
    const as = [...jump.querySelectorAll('a')];
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      as.forEach(a => { const on = a.getAttribute('href') === '#' + e.target.id; a.classList.toggle('on', on); if (on && jump.scrollWidth > jump.clientWidth) jump.querySelector('.wrap').scrollTo({ left: a.offsetLeft - 20, behavior: 'smooth' }); });
    }), { rootMargin: '-45% 0px -50% 0px' });
    $$('.cl').forEach(s => io.observe(s));
  }
}

/* advisory board profiles */
{
  const open = id => { const d = document.getElementById(id); if (d && d.showModal) { d.showModal(); document.documentElement.style.overflow = 'hidden'; } };
  document.querySelectorAll('[data-dlg]').forEach(b => b.addEventListener('click', () => open(b.dataset.dlg)));
  document.querySelectorAll('dialog.bio').forEach(d => {
    const close = () => d.close();
    d.querySelector('.bio-x').addEventListener('click', close);
    d.addEventListener('click', e => { if (e.target === d) close(); });
    d.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
  });
}
