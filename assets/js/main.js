(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Header: solid once scrolled; nav shows the section in view
  const head = $('[data-head]');
  const onScroll = () => head && head.classList.toggle('is-stuck', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const navLinks = $$('.nav a');
  if ('IntersectionObserver' in window && navLinks.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        navLinks.forEach((a) => a.setAttribute('aria-current', a.getAttribute('href') === '#' + e.target.id ? 'true' : 'false'));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach((a) => { const t = $(a.getAttribute('href')); if (t) io.observe(t); });
  }

  // Mobile menu
  const btn = $('[data-menu-btn]');
  const menu = $('[data-menu]');
  if (btn && menu) {
    const set = (open) => {
      menu.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      $('[data-open]', btn).toggleAttribute('hidden', open);
      $('[data-close]', btn).toggleAttribute('hidden', !open);
      if (open) head.classList.add('is-stuck'); else onScroll();
    };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    $$('a', menu).forEach((a) => a.addEventListener('click', () => set(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('open')) { set(false); btn.focus(); } });
  }

  // Services tabs
  $$('[data-tabs]').forEach((wrap) => {
    const tabs = $$('[role="tab"]', wrap);
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        const p = document.getElementById(t.getAttribute('aria-controls'));
        if (p) p.hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => {
        const k = e.key;
        let n = null;
        if (k === 'ArrowRight' || k === 'ArrowDown') n = tabs[(i + 1) % tabs.length];
        if (k === 'ArrowLeft' || k === 'ArrowUp') n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (k === 'Home') n = tabs[0];
        if (k === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
  });

  // Reveal images once
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ro = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach((el, i) => { el.style.transitionDelay = (i % 3) * 60 + 'ms'; ro.observe(el); });
  } else reveals.forEach((el) => el.classList.add('in'));

  // Lightbox
  const lb = $('[data-lb]');
  const shots = $$('[data-gallery] .shot');
  if (lb && shots.length) {
    const img = $('[data-lb-img]', lb);
    const cap = $('[data-lb-cap]', lb);
    let idx = 0; let last = null;
    const show = (i) => {
      idx = (i + shots.length) % shots.length;
      const s = shots[idx]; const t = $('img', s);
      img.src = s.dataset.full; img.alt = t.alt;
      cap.textContent = $('figcaption', s).textContent.trim();
    };
    const open = (i) => {
      last = document.activeElement; show(i);
      lb.hidden = false; requestAnimationFrame(() => lb.classList.add('open'));
      document.body.style.overflow = 'hidden'; $('[data-lb-close]', lb).focus();
    };
    const close = () => {
      lb.classList.remove('open'); document.body.style.overflow = '';
      setTimeout(() => { lb.hidden = true; }, 220);
      if (last) last.focus();
    };
    shots.forEach((s, i) => {
      s.addEventListener('click', () => open(i));
      s.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); } });
    });
    $('[data-lb-close]', lb).addEventListener('click', close);
    $('[data-lb-prev]', lb).addEventListener('click', () => show(idx - 1));
    $('[data-lb-next]', lb).addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', (e) => {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
      if (e.key === 'Tab') { // keep focus inside
        const f = $$('button', lb); const first = f[0]; const end = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); end.focus(); }
        else if (!e.shiftKey && document.activeElement === end) { e.preventDefault(); first.focus(); }
      }
    });
    let x0 = null;
    lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); x0 = null;
    });
  }

  // Before / after
  const ba = $('[data-ba]');
  if (ba) {
    const range = $('input', ba);
    const set = () => ba.style.setProperty('--pos', range.value + '%');
    range.addEventListener('input', set);
    const pairs = {
      fence: { cap: 'An overgrown border cut back and cleared, then a new close-board fence put up.', b: 'fence-before', a: 'fence-after', ba: 'overgrown bamboo and shrubs along the boundary', aa: 'border cleared with a new timber fence' },
      lawn: { cap: 'A weedy patch cleared, levelled and finished with new turf.', b: 'lawn-before', a: 'lawn-after', ba: 'weeds and long grass in a small back garden', aa: 'the same corner with fresh turf laid' },
    };
    const capEl = $('[data-ba-caption]');
    $$('[data-pair]').forEach((b) => b.addEventListener('click', () => {
      const p = pairs[b.dataset.pair];
      $$('[data-pair]').forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
      [['.before', p.b, 'Before: ' + p.ba], ['.after', p.a, 'After: ' + p.aa]].forEach(([sel, n, alt]) => {
        const im = $(sel, ba);
        im.srcset = `images/work/${n}-sm.webp 800w, images/work/${n}.webp 1600w`;
        im.src = `images/work/${n}-sm.webp`; im.alt = alt;
      });
      capEl.textContent = p.cap; range.value = 50; set();
    }));
  }

  // Quote form: inline validation and a sending state
  const form = $('[data-form]');
  if (form) {
    const fields = $$('.field', form);
    const check = (f) => {
      const el = $('input,select,textarea', f);
      const ok = el.checkValidity() && (!el.required || el.value.trim() !== '');
      f.classList.toggle('bad', !ok);
      el.setAttribute('aria-invalid', String(!ok));
      return ok;
    };
    fields.forEach((f) => {
      const el = $('input,select,textarea', f);
      el.addEventListener('blur', () => { if (el.value) check(f); });
      el.addEventListener('input', () => { if (f.classList.contains('bad')) check(f); });
    });
    form.addEventListener('submit', (e) => {
      const bad = fields.filter((f) => !check(f));
      if (bad.length) { e.preventDefault(); $('input,select,textarea', bad[0]).focus(); return; }
      const b = $('.submit', form); b.disabled = true; $('[data-label]', b).textContent = 'Sending…';
    });
  }
})();
