{
  // Contact settings shared by every page.
  const CONFIG = { email: "indoafricaglobalconnect@gmail.com", whatsapp: "32497770163", phone: "+32 497 77 01 63", cin: "U70200TS2025PTC204901" };
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const WA_URL = CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}?text=` + encodeURIComponent("Bonjour IndoAfrica Global Connect, je souhaite vous parler d’un projet.") : '';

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
      if (!n || !/^\S+@\S+\.\S+$/.test(m)) { ok.textContent = 'Merci d’indiquer votre nom et une adresse e-mail valide.'; return; }
      const v = id => $(id).value.trim();
      const body = `Name: ${n}\nOrganisation: ${v('#f-org')}\nEmail: ${m}\nPhone: ${v('#f-phone')}\nBased in: ${v('#f-region')}\nSector: ${v('#f-sector')}\n\n${v('#f-msg')}`;
      location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('Nouvelle demande de ' + n)}&body=${encodeURIComponent(body)}`;
      ok.textContent = `Merci, ${n}. Votre messagerie s’est ouverte avec votre message prêt à être envoyé.`;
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

/* language suggestion: English pages only, for visitors whose browser prefers French; never redirects */
(() => {
  const html = document.documentElement;
  if ((html.lang || 'en').slice(0, 2) !== 'en') return;
  const alt = document.querySelector('.nav .lang a[hreflang="fr"]');
  if (!alt) return;
  let seen = null; try { seen = localStorage.getItem('ia-lang'); } catch (e) {}
  if (seen) return;
  const pref = (navigator.languages || [navigator.language || '']).map(l => (l || '').slice(0, 2).toLowerCase());
  if (pref[0] !== 'fr') return;
  const remember = v => { try { localStorage.setItem('ia-lang', v); } catch (e) {} };
  const b = document.createElement('div'); b.className = 'lsug'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Langue');
  b.setAttribute('lang', 'fr');
  const t = document.createElement('span'); t.textContent = 'Ce site existe en fran\u00e7ais.';
  const a = document.createElement('a'); a.href = alt.getAttribute('href'); a.hreflang = 'fr'; a.textContent = 'Lire en fran\u00e7ais';
  a.addEventListener('click', () => remember('fr'));
  const x = document.createElement('button'); x.type = 'button'; x.setAttribute('aria-label', 'Fermer'); x.textContent = '\u00d7';
  x.addEventListener('click', () => { remember('en'); b.remove(); });
  b.append(t, a, x);
  setTimeout(() => document.body.appendChild(b), 1200);
})();

/* ===================== mobile experience (phones only) ===================== */
if (matchMedia('(max-width:700px)').matches) {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const CHEV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const SWIPE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* header hides on scroll down, returns on scroll up */
  const hdr = $('#hdr');
  if (hdr) {
    let ly = scrollY, tk = false;
    addEventListener('scroll', () => {
      if (tk) return; tk = true;
      requestAnimationFrame(() => {
        const y = scrollY;
        if (!hdr.classList.contains('open')) {
          if (y > 140 && y > ly + 4) hdr.classList.add('m-hide');
          else if (y < ly - 4 || y < 140) hdr.classList.remove('m-hide');
        }
        ly = y; tk = false;
      });
    }, { passive: true });
    const menu = $('#menu');
    if (menu) menu.addEventListener('click', () => document.body.classList.toggle('m-menu', hdr.classList.contains('open')));
    $$('#links a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('m-menu')));
  }

  /* smooth page-to-page transition */
  document.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a || e.defaultPrevented || a.target || e.metaKey || e.ctrlKey) return;
    const h = a.getAttribute('href') || '';
    if (!/^[a-z-]+\.html(#.*)?$/.test(h) || h.split('#')[0] === (location.pathname.split('/').pop() || 'index.html')) return;
    e.preventDefault();
    document.body.classList.add('m-leave');
    setTimeout(() => { location.href = h; }, 190);
  });
  addEventListener('pageshow', e => { if (e.persisted) document.body.classList.remove('m-leave'); });

  /* swipe carousels with dots */
  const swipe = (el, opt = {}) => {
    if (!el || el.classList.contains('m-sw') || el.children.length < 2) return;
    el.classList.add('m-sw');
    if (opt.sm) el.classList.add('m-sm');
    const kids = [...el.children];
    const col = getComputedStyle(el).color;
    const dots = document.createElement('div');
    dots.className = 'm-dots'; dots.setAttribute('aria-hidden', 'true'); dots.style.color = col;
    dots.innerHTML = kids.map(() => '<i></i>').join('');
    el.after(dots);
    if (opt.hint) {
      const h = document.createElement('p');
      h.className = 'm-hint'; h.style.color = col; h.innerHTML = 'Glissez ' + SWIPE;
      el.before(h);
    }
    const upd = () => {
      const c = el.scrollLeft + el.clientWidth * .5; let best = 0, bd = 1e9;
      kids.forEach((k, i) => { const d = Math.abs(k.offsetLeft + k.offsetWidth / 2 - c); if (d < bd) { bd = d; best = i; } });
      if (el.scrollLeft < 8) best = 0;
      kids.forEach((k, i) => k.classList.toggle('m-off', !opt.sm && i !== best));
      [...dots.children].forEach((d, i) => d.classList.toggle('on', i === best));
    };
    let t = false;
    el.addEventListener('scroll', () => { if (!t) { t = true; requestAnimationFrame(() => { upd(); t = false; }); } }, { passive: true });
    upd();
  };

  /* collapsible block: hides `el` behind a pill button */
  const collapse = (el, label, less = 'Réduire') => {
    if (!el || el.closest('.m-col')) return;
    const w = document.createElement('div'); w.className = 'm-col';
    el.before(w); w.appendChild(el);
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'm-tg'; b.setAttribute('aria-expanded', 'false');
    b.innerHTML = `<span>${label}</span>${CHEV}`;
    w.before(b);
    b.addEventListener('click', ev => {
      ev.stopPropagation();
      const o = w.classList.toggle('m-show');
      b.setAttribute('aria-expanded', o); b.firstChild.textContent = o ? less : label;
    });
  };

  /* long paragraphs: clamp to five lines with Read more */
  const clamp = p => {
    if (!p || p.offsetHeight < 170) return;
    p.classList.add('m-clamp');
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'm-tg'; b.setAttribute('aria-expanded', 'false');
    b.innerHTML = `<span>Read more</span>${CHEV}`;
    p.after(b);
    b.addEventListener('click', () => {
      const o = p.classList.toggle('m-show');
      b.setAttribute('aria-expanded', o); b.firstChild.textContent = o ? 'Réduire' : 'Lire la suite';
    });
  };

  /* menu footer: call to action and direct contact */
  const links = $('#links');
  if (links && !links.querySelector('.m-mf')) {
    const wa = $('.wa'), mail = $('#ft-mail');
    const f = document.createElement('div'); f.className = 'm-mf';
    f.innerHTML = '<a class="m-cta" href="contact.html">Prendre contact <span aria-hidden="true">\u2192</span></a>'
      + (wa && wa.getAttribute('href') ? '<a class="m-wa" href="' + wa.getAttribute('href') + '" target="_blank" rel="noopener">WhatsApp</a>' : '')
      + (mail ? '<small>' + mail.textContent + '</small>' : '');
    const lg = $('.nav .lang');
    if (lg) { const c = lg.cloneNode(true); c.classList.add('m-lang'); const NM = { en: 'English', fr: 'Fran\u00e7ais', ar: '\u0627\u0644\u0639\u0631\u0628\u064a\u0629' }; c.querySelectorAll('a,span').forEach(e => { if (NM[e.lang]) e.textContent = NM[e.lang]; }); f.prepend(c); }
    links.appendChild(f);
  }

  const run = () => {
    /* home */
    const st = $('#sxstage');
    if (st) {
      const sx = $('#sx'); if (sx) sx.classList.add('m-flat');
      st.querySelectorAll('.sx-p').forEach(p => collapse(p.querySelector('.sx-body ul'), 'Ce que nous livrons'));
      swipe(st, { hint: true });
    }
    swipe($('.bgrid:not(.duo)'), { sm: true, hint: true });
    swipe($('.wwh-g'), { hint: true });
    /* brics */
    swipe($('.br-k'), { sm: true });
    swipe($('.br-o'), { hint: true });
    /* about */
    swipe($('.tl'));
    swipe($('.val-g'), { hint: true });
    const group = sib => {
      if (!sib.length) return;
      if (sib.length < 2) return clamp(sib[0]);
      const p = sib[0], rest = sib.slice(1);
      rest.forEach(x => x.classList.add('m-xp'));
      p.classList.add('m-clamp');
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'm-tg'; b.setAttribute('aria-expanded', 'false');
      b.innerHTML = `<span>Read more</span>${CHEV}`;
      sib[sib.length - 1].after(b);
      b.addEventListener('click', () => {
        const o = p.classList.toggle('m-show');
        rest.forEach(x => x.classList.toggle('m-xp', !o));
        b.setAttribute('aria-expanded', o); b.firstChild.textContent = o ? 'Réduire' : 'Lire la suite';
      });
    };
    const seen = new Set();
    $$('.ab2 .lead').forEach(p => { if (seen.has(p.parentElement)) return; seen.add(p.parentElement); group([...p.parentElement.querySelectorAll(':scope > .lead')]); });
    $$('.ab-story .body').forEach(d => group([...d.querySelectorAll(':scope > p')]));
    swipe($('.pillars.p5'), { hint: true });
    swipe($('.pa-g'), { hint: true });
    /* services: title, objective and outcome up front; details on tap */
    $$('.sv').forEach(sv => {
      const body = sv.children[1]; if (!body) return;
      if (sv.classList.contains('sv2')) {
        const fr = body.querySelector('.sv2-r'); if (fr) sv.children[0].append(fr);
        const cta = body.querySelector('.sv2-cta');
        collapse(body, 'Voir ce que vous obtenez');
        if (cta) sv.append(cta);
        return;
      }
      const out = sv.querySelector('.sv-out'); if (out) body.prepend(out);
      collapse(body, 'Voir le résultat et le périmètre');
    });
    /* board: one paragraph up front, the rest inside Read full profile */
    $$('.lead-s').forEach(ls => {
      const d = ls.querySelector('details.rm'); if (!d) return;
      const ps = [...d.parentElement.querySelectorAll(':scope > p')].slice(1);
      const ob = d.querySelector('.ox-b');
      ps.reverse().forEach(p => ob ? ob.prepend(p) : d.querySelector('summary').after(p));
    });
    swipe($('.bc-g'), { hint: true });
    /* projects */
    swipe($('.kg'), { hint: true });
    swipe($('.ev-g'));
    $$('.ag-c ul.det').forEach(u => collapse(u, 'Voir les résultats attendus'));
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
}
