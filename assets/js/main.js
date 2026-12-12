(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desktop = matchMedia('(min-width: 1024px)');

  // Hero entrance: once, after the hero photo is ready (or after 600ms at most)
  const hero = $('.hero');
  if (hero) {
    const img = $('.hero-photo img', hero);
    let done = false;
    const go = () => { if (!done) { done = true; requestAnimationFrame(() => hero.classList.add('is-ready')); } };
    if (img && !img.complete) { img.addEventListener('load', go, { once: true }); setTimeout(go, 600); } else go();
  }

  // Header shadow and the mobile call bar
  const header = $('.site-header'), callbar = $('#callbar'), contact = $('#contact');
  let contactVisible = false;
  if (contact && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { contactVisible = e.isIntersecting; onScroll(); }, { threshold: 0.15 }).observe(contact);
  }
  function onScroll() {
    const y = scrollY;
    header && header.classList.toggle('is-scrolled', y > 10);
    callbar && callbar.classList.toggle('is-shown', y > 380 && !contactVisible);
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const menu = $('#menu'), openBtn = $('#menu-open'), closeBtn = $('#menu-close');
  const setMenu = open => {
    if (!menu) return;
    menu.classList.toggle('is-open', open);
    openBtn && openBtn.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) closeBtn && closeBtn.focus(); else openBtn && openBtn.focus({ preventScroll: true });
  };
  openBtn && openBtn.addEventListener('click', () => setMenu(true));
  closeBtn && closeBtn.addEventListener('click', () => setMenu(false));
  menu && $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));

  // Scroll reveals (once)
  const revealEls = $$('.reveal, .draw');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(el => io.observe(el));
  } else revealEls.forEach(el => el.classList.add('is-in'));

  // Active nav link
  const navLinks = $$('.site-header .nav-link');
  if ('IntersectionObserver' in window && navLinks.length) {
    const map = new Map(navLinks.map(a => [a.getAttribute('href').slice(1), a]));
    const sio = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) navLinks.forEach(a => a.setAttribute('aria-current', a === map.get(e.target.id) ? 'true' : 'false'));
    }), { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((a, id) => { const s = document.getElementById(id); s && sio.observe(s); });
  }

  // Services explorer: tabs on desktop, accordion on phones
  const tabs = $$('.svc-tab');
  const select = (tab, focus) => {
    const isDesk = desktop.matches;
    const wasOpen = tab.getAttribute('aria-selected') === 'true';
    tabs.forEach(t => {
      const p = document.getElementById(t.getAttribute('aria-controls'));
      const on = t === tab && (isDesk || !wasOpen);
      t.setAttribute('aria-selected', on);
      t.tabIndex = on || (!isDesk) ? 0 : -1;
      p.hidden = !on;
      p.classList.toggle('is-shown', on);
    });
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      if (!desktop.matches) return;
      const k = e.key; let n = null;
      if (k === 'ArrowDown' || k === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
      if (k === 'ArrowUp' || k === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (k === 'Home') n = tabs[0];
      if (k === 'End') n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); select(n, true); }
    });
  });
  const svc = $('[data-tabs]');
  if (svc) {
    const fixMode = () => {
      svc.setAttribute('role', desktop.matches ? 'tablist' : 'presentation');
      if (desktop.matches && !tabs.some(t => t.getAttribute('aria-selected') === 'true')) select(tabs[0]);
    };
    fixMode();
    desktop.addEventListener('change', fixMode);
  }

  // "Back to natural": the photo wipes from before to after as the steps scroll past
  const media = $('#story-media'), steps = $('#story-steps'), rail = $('#story-rail'), tag = $('#story-tag');
  const stepEls = $$('.step');
  if (media && steps) {
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = innerHeight;
      let p;
      if (desktop.matches) {
        const r = steps.getBoundingClientRect();
        p = (vh * 0.6 - r.top) / (r.height - vh * 0.3);
      } else {
        const r = media.getBoundingClientRect();
        p = (vh * 0.85 - r.top) / (vh * 0.6);
      }
      p = Math.min(1, Math.max(0, p));
      // the wipe happens between steps 2 and 3
      const wipe = reduce ? (p > 0.5 ? 100 : 0) : Math.min(100, Math.max(0, (p - 0.35) / 0.3 * 100));
      media.style.setProperty('--wipe', wipe + '%');
      if (tag) tag.textContent = wipe > 50 ? 'After' : 'Before';
      if (rail) rail.style.setProperty('--p', p.toFixed(3));
      stepEls.forEach((s, i) => s.classList.toggle('is-active', desktop.matches ? p >= i / stepEls.length + 0.02 : true));
    };
    const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    addEventListener('scroll', req, { passive: true });
    addEventListener('resize', req);
    update();
  }

  // Before and after slider
  const ba = $('#ba');
  if (ba) {
    const range = $('input', ba), before = $('#ba-before'), after = $('#ba-after');
    const set = v => ba.style.setProperty('--pos', v + '%');
    range.addEventListener('input', () => set(range.value));
    const pairs = {
      fence: ['Before: overgrown shrubs and bamboo along the boundary', 'After: new close-board fence along a cleared border'],
      lawn: ['Before: a weedy, overgrown patch beside the decking', 'After: new turf with a curved edge and gravel border'],
      path: ['Before: an overgrown border spilling over the side path', 'After: the border cleared and laid with white gravel'],
    };
    $$('.pair-btn').forEach(btn => btn.addEventListener('click', () => {
      const k = btn.dataset.pair;
      $$('.pair-btn').forEach(b => b.setAttribute('aria-pressed', b === btn));
      const src = (n, s) => `images/work/${k}-${n}${s}.webp`;
      [[before, 'before', 0], [after, 'after', 1]].forEach(([img, n, i]) => {
        img.srcset = `${src(n, '-sm')} 760w, ${src(n, '')} 1400w`;
        img.src = src(n, '-sm');
        img.alt = pairs[k][i];
      });
      range.value = 50; set(50);
    }));
  }

  // Recent work strip: arrows and drag to scroll
  const strip = $('#strip');
  if (strip) {
    $$('[data-strip]').forEach(b => b.addEventListener('click', () => strip.scrollBy({ left: Number(b.dataset.strip) * strip.clientWidth * 0.7, behavior: reduce ? 'auto' : 'smooth' })));
    let down = false, startX = 0, startL = 0, moved = false;
    strip.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; startX = e.clientX; startL = strip.scrollLeft; });
    addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) { moved = true; strip.classList.add('is-dragging'); }
      strip.scrollLeft = startL - dx;
    });
    addEventListener('pointerup', () => { if (down) { down = false; strip.classList.remove('is-dragging'); } });
    strip.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  }

  // Lightbox
  const lb = $('#lightbox'), lbImg = $('#lb-img'), lbCap = $('#lb-cap');
  const items = $$('#strip figure');
  let idx = 0, lastFocus = null;
  const show = i => {
    idx = (i + items.length) % items.length;
    const f = items[idx], b = $('button', f), im = $('img', f);
    lbImg.src = b.dataset.full; lbImg.alt = im.alt; lbCap.textContent = $('figcaption', f).textContent;
  };
  const openLb = i => { lastFocus = document.activeElement; show(i); lb.classList.add('is-open'); document.body.style.overflow = 'hidden'; $('[data-lb="close"]', lb).focus(); };
  const closeLb = () => { lb.classList.remove('is-open'); document.body.style.overflow = ''; lastFocus && lastFocus.focus({ preventScroll: true }); };
  if (lb) {
    items.forEach((f, i) => $('button', f).addEventListener('click', () => openLb(i)));
    lb.addEventListener('click', e => {
      const a = e.target.closest('[data-lb]');
      if (a) { a.dataset.lb === 'close' ? closeLb() : show(idx + (a.dataset.lb === 'next' ? 1 : -1)); }
      else if (e.target === lb) closeLb();
    });
    let tx = null;
    lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1)); tx = null; });
  }
  addEventListener('keydown', e => {
    if (lb && lb.classList.contains('is-open')) {
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowRight') show(idx + 1);
      if (e.key === 'ArrowLeft') show(idx - 1);
    } else if (menu && menu.classList.contains('is-open') && e.key === 'Escape') setMenu(false);
  });

  // Links that preselect a service in the form
  const svcSelect = $('#f-service');
  $$('[data-service]').forEach(a => a.addEventListener('click', () => { if (svcSelect) svcSelect.value = a.dataset.service; }));

  // Quote form: inline validation and a sending state
  const form = $('#quote-form');
  if (form) {
    const check = field => {
      const input = $('input, select, textarea', field);
      const ok = input.checkValidity() && (input.value.trim() !== '' || !input.required);
      field.classList.toggle('is-bad', !ok);
      input.setAttribute('aria-invalid', !ok);
      return ok;
    };
    const fields = $$('.field', form);
    fields.forEach(f => {
      const input = $('input, select, textarea', f);
      input.addEventListener('blur', () => { if (input.value) check(f); });
      input.addEventListener('input', () => { if (f.classList.contains('is-bad')) check(f); });
    });
    form.addEventListener('submit', e => {
      const bad = fields.filter(f => !check(f));
      if (bad.length) { e.preventDefault(); $('input, select, textarea', bad[0]).focus(); return; }
      const btn = $('button[type="submit"]', form);
      btn.classList.add('is-loading'); btn.disabled = true;
      $('.lbl-text', btn).textContent = 'Sending…';
    });
  }

  $$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
})();
