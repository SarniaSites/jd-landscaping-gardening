/* JD Landscaping & Gardening: menu, header, hero entrance, reveals, services tabs,
   the "Back to natural" ring, before/after, work strip + lightbox, quote form. */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const motion = document.documentElement.classList.contains('motion');

  /* Header: solid on scroll, active link */
  const nav = $('#nav'), callbar = $('#callbar'), hero = $('.hero');
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('is-scrolled', y > 40);
    if (callbar && hero) callbar.classList.toggle('is-on', y > hero.offsetHeight * 0.55);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const links = $$('.nav-pill .links a');
  const sections = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === '#' + e.target.id ? 'true' : 'false'));
    }), { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => io.observe(s));
  }

  /* Mobile menu */
  const menu = $('#menu'), openBtn = $('#menu-open'), closeBtn = $('#menu-close');
  const setMenu = open => {
    menu.classList.toggle('is-open', open);
    openBtn.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
    (open ? closeBtn : openBtn).focus({ preventScroll: true });
  };
  openBtn?.addEventListener('click', () => setMenu(true));
  closeBtn?.addEventListener('click', () => setMenu(false));
  $$('#menu nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* Hero entrance (once) */
  const startHero = () => requestAnimationFrame(() => hero?.classList.add('is-in'));
  if (document.fonts?.ready) Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 600))]).then(startHero); else startHero();

  /* Measure drawn lines so they can draw in */
  $$('.draw-in').forEach(svg => $$('path, line, rect, circle, polyline', svg).forEach(p => {
    try { p.style.setProperty('--len', Math.ceil(p.getTotalLength()) + 1); } catch (e) {}
  }));

  /* Scroll reveals (once) */
  const revealEls = $$('[data-reveal], .clip-reveal, .draw-in');
  if ('IntersectionObserver' in window && motion) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); e.target.dispatchEvent(new Event('revealed')); }
    }), { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  } else revealEls.forEach(el => el.classList.add('is-in'));

  /* Services explorer (ARIA tabs) */
  const tabs = $$('#svc-tabs [role=tab]');
  const select = (tab, focus) => {
    tabs.forEach(t => {
      const on = t === tab, panel = $('#' + t.getAttribute('aria-controls'));
      t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; panel.hidden = !on;
      if (on && motion) {
        const d = $('.draw-in', panel); d.classList.remove('is-in'); void d.offsetWidth; requestAnimationFrame(() => d.classList.add('is-in'));
        panel.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
      }
    });
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => {
      select(t);
      if (innerWidth < 1024) { const p = $('#' + t.getAttribute('aria-controls')); if (p.getBoundingClientRect().top > innerHeight * 0.6) p.scrollIntoView({ behavior: motion ? 'smooth' : 'auto', block: 'start' }); }
    });
    t.addEventListener('keydown', e => {
      const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (k) { e.preventDefault(); select(tabs[(i + k + tabs.length) % tabs.length], true); }
      if (e.key === 'Home') { e.preventDefault(); select(tabs[0], true); }
      if (e.key === 'End') { e.preventDefault(); select(tabs[tabs.length - 1], true); }
    });
  });

  /* Back to natural: the logo's ring draws as you read the job, and the photo turns finished */
  const steps = $$('#steps .step'), ring = $('#ring'), prog = $('#ring-prog'), tag = $('#ring-tag');
  const labels = ['Day one', 'Path out', 'Turf down', 'Finished'];
  const story = () => {
    if (!steps.length) return;
    const mid = innerHeight * 0.55;
    let active = -1;
    steps.forEach((s, i) => { if (s.getBoundingClientRect().top < mid) active = i; });
    const first = steps[0].getBoundingClientRect(), last = steps[steps.length - 1].getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (mid - first.top) / (last.top + last.height * 0.35 - first.top)));
    prog.setAttribute('stroke-dashoffset', (1 - p).toFixed(3));
    steps.forEach((s, i) => { s.classList.toggle('is-active', i === active); s.classList.toggle('is-past', i < active); });
    ring.classList.toggle('is-done', active >= 2);
    const label = labels[Math.max(0, active)];
    if (tag.textContent !== label) tag.textContent = label;
  };
  if (steps.length) { addEventListener('scroll', story, { passive: true }); addEventListener('resize', story); story(); }

  /* Before / after */
  const ba = $('#ba');
  if (ba) {
    const bBefore = $('.before', ba), bAfter = $('.after', ba), toggles = $$('.lbl button', ba);
    const show = state => { ba.dataset.state = state; toggles.forEach(b => b.setAttribute('aria-pressed', b.dataset.show === state)); };
    toggles.forEach(b => b.addEventListener('click', () => show(b.dataset.show)));
    const src = (n, w) => `images/work/${n}${w}.webp`;
    $$('#ba-picks .ba-pick').forEach(p => p.addEventListener('click', () => {
      $$('#ba-picks .ba-pick').forEach(q => q.setAttribute('aria-pressed', q === p));
      const n = p.dataset.img;
      [[bBefore, n + '-before', p.dataset.b], [bAfter, n + '-after', p.dataset.a]].forEach(([img, f, alt]) => {
        img.srcset = `${src(f, '-sm')} 800w, ${src(f, '')} 1600w`; img.src = src(f, '-sm'); img.alt = alt;
      });
      show('before'); setTimeout(() => show('after'), 650);
    }));
    /* First time it scrolls into view: start on before, wipe to after */
    if (motion) { show('before'); ba.addEventListener('revealed', () => setTimeout(() => show('after'), 900), { once: true }); }
  }

  /* Work strip: drag on desktop, buttons */
  const strip = $('#strip');
  if (strip) {
    let down = false, sx = 0, sl = 0, moved = 0;
    strip.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = 0; sx = e.clientX; sl = strip.scrollLeft; });
    addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx)); if (moved > 5) strip.classList.add('is-dragging'); strip.scrollLeft = sl - dx; });
    addEventListener('pointerup', () => { if (!down) return; down = false; setTimeout(() => strip.classList.remove('is-dragging'), 0); });
    strip.addEventListener('dragstart', e => e.preventDefault());
    const step = () => Math.min(strip.clientWidth * 0.8, 640);
    $('#strip-prev')?.addEventListener('click', () => strip.scrollBy({ left: -step(), behavior: motion ? 'smooth' : 'auto' }));
    $('#strip-next')?.addEventListener('click', () => strip.scrollBy({ left: step(), behavior: motion ? 'smooth' : 'auto' }));
  }

  /* Lightbox */
  const lb = $('#lightbox'), lbImg = $('#lb-img'), lbCap = $('#lb-cap');
  const shots = $$('#strip .shot');
  let idx = 0, lastFocus = null;
  const showShot = i => {
    idx = (i + shots.length) % shots.length;
    const a = shots[idx];
    lbImg.src = a.getAttribute('href'); lbImg.alt = $('img', a).alt; lbCap.textContent = a.dataset.caption;
  };
  const openLb = i => { lastFocus = document.activeElement; showShot(i); lb.classList.add('is-open'); document.body.style.overflow = 'hidden'; $('#lb-close').focus(); };
  const closeLb = () => { lb.classList.remove('is-open'); document.body.style.overflow = ''; lastFocus?.focus(); };
  shots.forEach((a, i) => a.addEventListener('click', e => { e.preventDefault(); if (!strip.classList.contains('is-dragging')) openLb(i); }));
  $('#lb-close')?.addEventListener('click', closeLb);
  $('#lb-prev')?.addEventListener('click', () => showShot(idx - 1));
  $('#lb-next')?.addEventListener('click', () => showShot(idx + 1));
  lb?.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  let tx = 0;
  lb?.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  lb?.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) showShot(idx + (d < 0 ? 1 : -1)); });

  /* Keyboard: Esc closes, arrows in the lightbox, simple focus trap */
  addEventListener('keydown', e => {
    const lbOpen = lb?.classList.contains('is-open'), menuOpen = menu?.classList.contains('is-open');
    if (e.key === 'Escape') { if (lbOpen) closeLb(); else if (menuOpen) setMenu(false); }
    if (lbOpen && e.key === 'ArrowRight') showShot(idx + 1);
    if (lbOpen && e.key === 'ArrowLeft') showShot(idx - 1);
    if (e.key === 'Tab' && (lbOpen || menuOpen)) {
      const box = lbOpen ? lb : menu, f = $$('a, button', box), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* Buttons that pre-pick the type of work in the form */
  const svcSelect = $('#f-service');
  $$('[data-service]').forEach(a => a.addEventListener('click', () => { if (svcSelect) svcSelect.value = a.dataset.service; }));

  /* Quote form: inline checks, then a sending state */
  const form = $('#quote-form');
  if (form) {
    const check = input => {
      const field = input.closest('.field');
      const bad = !input.checkValidity() || (input.required && !input.value.trim());
      field?.classList.toggle('is-bad', bad); input.setAttribute('aria-invalid', bad);
      return !bad;
    };
    $$('input:not([type=hidden]):not([name=_honey]), textarea', form).forEach(i => {
      i.addEventListener('blur', () => { if (i.value) check(i); });
      i.addEventListener('input', () => { if (i.closest('.field').classList.contains('is-bad')) check(i); });
    });
    form.addEventListener('submit', e => {
      const fields = $$('input:not([type=hidden]):not([name=_honey]), textarea', form);
      const ok = fields.map(check).every(Boolean);
      if (!ok) { e.preventDefault(); fields.find(f => f.getAttribute('aria-invalid') === 'true')?.focus(); return; }
      const btn = $('.form-btn', form); btn.disabled = true; btn.textContent = 'Sending…';
      $('#form-note').textContent = 'Sending your message to Josh.';
    });
  }
})();
