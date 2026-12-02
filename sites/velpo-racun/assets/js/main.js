/* Velpo — Mjesečni račun */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- nav ---------- */
  const nav = $('[data-nav]');
  let lastY = 0;
  const onScroll = (y) => {
    nav.classList.toggle('is-scrolled', y > 20);
    nav.classList.toggle('is-hidden', y > 600 && y > lastY + 4);
    if (y < lastY - 4 || y < 600) nav.classList.remove('is-hidden');
    lastY = y;
  };

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4) });
    lenis.on('scroll', ({ scroll }) => onScroll(scroll));
    if (window.gsap && window.ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  } else {
    window.addEventListener('scroll', () => onScroll(window.scrollY), { passive: true });
  }

  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      const el = id.length > 1 ? $(id) : null;
      if (!el) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(el, { offset: id === '#top' ? 0 : -70 });
      else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  /* ---------- plan → form ---------- */
  const form = $('[data-form]');
  $$('[data-pick]').forEach((b) => b.addEventListener('click', () => {
    form.elements.paket.value = b.dataset.pick;
  }));

  /* ---------- form ---------- */
  const nosite = form.elements.nosite;
  nosite.addEventListener('change', () => {
    form.elements.web.disabled = nosite.checked;
    if (nosite.checked) form.elements.web.value = '';
  });
  const setBad = (name, bad) => form.elements[name].closest('.field').classList.toggle('is-bad', bad);
  ['ime', 'email'].forEach((n) => form.elements[n].addEventListener('input', () => setBad(n, false)));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = form.elements;
    const badName = !f.ime.value.trim();
    const badMail = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim());
    setBad('ime', badName); setBad('email', badMail);
    if (badName) { f.ime.focus(); return; }
    if (badMail) { f.email.focus(); return; }
    const web = f.nosite.checked ? 'Još nemam stranicu' : (f.web.value.trim() || 'nije upisano');
    const body = [
      `Ime i prezime: ${f.ime.value.trim()}`,
      `Email: ${f.email.value.trim()}`,
      `Stranica: ${web}`,
      `Djelatnost: ${f.posao.value.trim() || 'nije upisano'}`,
      `Paket: ${f.paket.value}`,
    ].join('\n');
    const href = `mailto:info@velpo.co?subject=${encodeURIComponent('Besplatni audit stranice')}&body=${encodeURIComponent(body)}`;
    $('[data-ok]').textContent = 'Hvala! Otvaramo vaš program za email s već ispunjenom porukom. Samo je pošaljite, a mi odgovaramo unutar 24 sata.';
    window.location.href = href;
  });

  /* ---------- compare slider ---------- */
  const cmp = $('[data-compare]');
  if (cmp) {
    const range = $('.cmp__range', cmp);
    const set = (v) => cmp.style.setProperty('--pos', v + '%');
    range.addEventListener('input', () => set(range.value));
    if ('IntersectionObserver' in window) new IntersectionObserver(([en]) => cmp.classList.toggle('is-visible', en.isIntersecting)).observe(cmp);
    range.addEventListener('pointerdown', () => cmp.classList.add('is-drag'));
    window.addEventListener('pointerup', () => cmp.classList.remove('is-drag'));
    // Gentle hint once it enters the viewport
    if (!reduce && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(([en]) => {
        if (!en.isIntersecting) return;
        io.disconnect();
        if (range.value !== '50') return;
        const o = { v: 50 };
        if (window.gsap) {
          gsap.timeline()
            .to(o, { v: 28, duration: 0.7, ease: 'power3.inOut', onUpdate: () => set(o.v) })
            .to(o, { v: 62, duration: 0.8, ease: 'power3.inOut', onUpdate: () => set(o.v) })
            .to(o, { v: 50, duration: 0.6, ease: 'power3.out', onUpdate: () => { set(o.v); range.value = Math.round(o.v); } });
        }
      }, { threshold: 0.6 });
      io.observe(cmp);
    }
  }

  /* ---------- FAQ: smooth open/close ---------- */
  $$('.faq details').forEach((d) => {
    const sum = $('summary', d);
    const body = $('div', d);
    sum.addEventListener('click', (e) => {
      if (reduce || !body.animate) return;
      e.preventDefault();
      if (d.open) {
        const h = body.offsetHeight;
        body.animate([{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 260, easing: 'cubic-bezier(0.4,0,1,1)' })
          .onfinish = () => { d.open = false; };
      } else {
        d.open = true;
        const h = body.offsetHeight;
        body.animate([{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(0.16,1,0.3,1)' });
      }
    });
  });

  if (reduce || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- HERO: the receipt prints ---------- */
  const slip = $('[data-print]');
  const rows = $$('.rows .row', slip);
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.15 });
  tl.from('.hero__title .line > span', { yPercent: 105, duration: 1, stagger: 0.09, ease: 'expo.out' })
    .from('.hero__lead, .hero__cta, .hero__small', { y: 18, opacity: 0, duration: 0.8, stagger: 0.08 }, '-=0.6')
    .from('.printer', { y: -12, opacity: 0, duration: 0.5 }, 0.2)
    .fromTo(slip, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 2.2, ease: 'power1.inOut', clearProps: 'clipPath' }, 0.45)
    .from(slip, { y: -40, duration: 2.2, ease: 'power1.inOut' }, 0.45)
    .from('.slip__head', { opacity: 0, duration: 0.3 }, 0.6)
    .from(rows, { opacity: 0, x: -6, duration: 0.25, stagger: 0.17, ease: 'none' }, 0.85)
    .from('.slip--hero .slip__total, .slip--hero .slip__foot', { opacity: 0, duration: 0.3, stagger: 0.12 }, '>-0.1')
    .fromTo('[data-stamp]', { scale: 1.9, opacity: 0, rotate: -30 }, { scale: 1, opacity: 1, rotate: -14, duration: 0.45, ease: 'expo.in' }, '>+0.05')
    .to('.slip--hero', { x: 2, y: 2, duration: 0.05, yoyo: true, repeat: 1, ease: 'none' }, '>');

  /* ---------- strike-through on "postoji" ---------- */
  const strike = $('[data-strike]');
  gsap.fromTo(strike, { '--strike': 0 }, {
    '--strike': 1, duration: 0.9, ease: 'expo.inOut',
    scrollTrigger: { trigger: strike, start: 'top 80%' },
  });

  /* ---------- symptoms: list appears as a list ---------- */
  gsap.from('[data-reveal]', {
    y: 24, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'expo.out',
    scrollTrigger: { trigger: '.symptoms', start: 'top 78%' },
  });

  /* ---------- the long bill prints line by line as you read ---------- */
  $$('[data-line]').forEach((li) => {
    gsap.from(li, {
      clipPath: 'inset(0 0 100% 0)', y: -10, duration: 0.7, ease: 'power2.out', clearProps: 'clipPath',
      scrollTrigger: { trigger: li, start: 'top 88%' },
    });
    gsap.from($('em', li), {
      scale: 1.6, opacity: 0, duration: 0.4, ease: 'back.out(3)', delay: 0.25,
      scrollTrigger: { trigger: li, start: 'top 88%' },
    });
  });
  gsap.from('.notbill li', {
    opacity: 0, x: -10, duration: 0.5, stagger: 0.12, ease: 'power2.out',
    scrollTrigger: { trigger: '.notbill', start: 'top 85%' },
  });

  /* ---------- process rail fills with scroll ---------- */
  const steps = $$('.step');
  ScrollTrigger.create({
    trigger: '[data-track]', start: 'top 70%', end: 'bottom 55%', scrub: true,
    onUpdate: (st) => {
      $('[data-rail]').parentElement.style.setProperty('--p', st.progress.toFixed(3));
      steps.forEach((s, i) => s.classList.toggle('is-on', st.progress >= i / (steps.length - 1) - 0.02));
    },
  });

  /* ---------- plans: three receipts tear off in turn ---------- */
  gsap.from('[data-plan]', {
    y: 60, opacity: 0, rotate: (i) => [-2, 0, 2][i], duration: 1, stagger: 0.12, ease: 'expo.out',
    scrollTrigger: { trigger: '.plans__row', start: 'top 80%' },
  });
  gsap.fromTo('.stamp--plan', { scale: 1.8, opacity: 0, rotate: -30 }, {
    scale: 1, opacity: 1, rotate: -14, duration: 0.45, ease: 'expo.in', delay: 0.6,
    scrollTrigger: { trigger: '.plans__row', start: 'top 80%' },
  });

  /* ---------- examples drift sideways with scroll (desktop) ---------- */
  ScrollTrigger.matchMedia({
    '(min-width: 901px)': () => {
      const strip = $('[data-strip]');
      const dist = () => Math.max(0, strip.scrollWidth - window.innerWidth + 40);
      gsap.fromTo(strip, { x: 0 }, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: '.work', start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true },
      });
    },
  });

  /* ---------- founder quote ---------- */
  gsap.from('.founder__quote', {
    y: 40, opacity: 0, duration: 1.1, ease: 'expo.out',
    scrollTrigger: { trigger: '.founder', start: 'top 70%' },
  });
})();
