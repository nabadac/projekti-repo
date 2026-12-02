/* Velpo — Arhitekt, izvođač, domar */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- nav ---------- */
  const nav = $('[data-nav]');
  let lastY = 0;
  const onScroll = (y) => {
    nav.classList.toggle('is-scrolled', y > 20);
    if (y > 600 && y > lastY + 4) nav.classList.add('is-hidden');
    else if (y < lastY - 4 || y < 600) nav.classList.remove('is-hidden');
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
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    const el = id.length > 1 ? $(id) : null;
    if (!el) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(el, { offset: id === '#top' ? 0 : -64 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }));

  /* ---------- form ---------- */
  const form = $('[data-form]');
  $$('[data-pick]').forEach((b) => b.addEventListener('click', () => { form.elements.paket.value = b.dataset.pick; }));
  const nosite = form.elements.nosite;
  nosite.addEventListener('change', () => {
    form.elements.web.disabled = nosite.checked;
    if (nosite.checked) form.elements.web.value = '';
  });
  const setBad = (n, bad) => form.elements[n].closest('.cell').classList.toggle('is-bad', bad);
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
    $('[data-ok]').textContent = 'Hvala! Otvaramo vaš program za email s već ispunjenom porukom. Samo je pošaljite, a mi odgovaramo unutar 24 sata.';
    window.location.href = `mailto:info@velpo.co?subject=${encodeURIComponent('Besplatni pregled stranice')}&body=${encodeURIComponent(body)}`;
  });

  /* ---------- FAQ ---------- */
  $$('.faq details').forEach((d) => {
    const body = $('div', d);
    $('summary', d).addEventListener('click', (e) => {
      if (reduce || !body.animate) return;
      e.preventDefault();
      if (d.open) {
        body.animate([{ height: body.offsetHeight + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 260, easing: 'cubic-bezier(0.4,0,1,1)' }).onfinish = () => { d.open = false; };
      } else {
        d.open = true;
        body.animate([{ height: '0px', opacity: 0 }, { height: body.offsetHeight + 'px', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(0.16,1,0.3,1)' });
      }
    });
  });

  /* ---------- SIGNATURE: architect → builder → caretaker ---------- */
  const stage = $('.roles__stage');
  const roles = $$('[data-role]');
  const body = $('.frame__body', stage);
  const setFw = () => stage.style.setProperty('--fw', body.clientWidth + 'px');
  setFw();
  window.addEventListener('resize', setFw);
  const setStage = (n) => {
    stage.dataset.stage = n;
    roles.forEach((r) => r.classList.toggle('is-active', r.dataset.role === String(n)));
  };
  setStage(1);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((ents) => {
      ents.forEach((en) => { if (en.isIntersecting) stage.classList.add('is-drawn'); });
    }, { threshold: 0.35 }).observe(stage);
    const io = new IntersectionObserver((ents) => {
      ents.forEach((en) => { if (en.isIntersecting) setStage(+en.target.dataset.role); });
    }, { rootMargin: window.innerWidth < 900 ? '-62% 0px -30% 0px' : '-45% 0px -45% 0px' });
    roles.forEach((r) => io.observe(r));
  } else {
    stage.classList.add('is-drawn');
  }

  /* ---------- examples: on touch, the sheet "builds" when centred ---------- */
  if (window.matchMedia('(hover: none)').matches && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((ents) => ents.forEach((en) => en.target.classList.toggle('is-built', en.isIntersecting)), { rootMargin: '-40% 0px -40% 0px' });
    $$('.sheet').forEach((s) => io.observe(s));
  }

  if (reduce || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.timeline({ delay: 0.1 })
    .from('.hero__title .line > span', { yPercent: 105, duration: 1, stagger: 0.1, ease: 'expo.out' })
    .from('.hero__lead, .hero__cta', { y: 18, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, '-=0.55');

  gsap.from('[data-reveal]', {
    y: 28, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'expo.out',
    scrollTrigger: { trigger: '.defects', start: 'top 80%' },
  });

  // Gantt: each bar is measured out, like a dimension line being drawn
  ScrollTrigger.matchMedia({
    '(min-width: 1081px)': () => {
      gsap.from('.bar__line', {
        scaleX: 0, duration: 0.9, stagger: 0.18, ease: 'power3.inOut',
        scrollTrigger: { trigger: '[data-gantt]', start: 'top 75%' },
      });
      gsap.from('.bar__text', {
        opacity: 0, y: 10, duration: 0.6, stagger: 0.18, delay: 0.35, ease: 'power2.out',
        scrollTrigger: { trigger: '[data-gantt]', start: 'top 75%' },
      });
    },
  });

  gsap.from('[data-plan]', {
    y: 40, opacity: 0, duration: 0.9, stagger: 0.1, ease: 'expo.out',
    scrollTrigger: { trigger: '.plans__row', start: 'top 82%' },
  });

  gsap.from('.sheet', {
    y: 30, opacity: 0, duration: 0.8, stagger: 0.07, ease: 'expo.out',
    scrollTrigger: { trigger: '.work__grid', start: 'top 82%' },
  });

  gsap.from('.founder__quote', {
    y: 40, opacity: 0, duration: 1.1, ease: 'expo.out',
    scrollTrigger: { trigger: '.founder', start: 'top 70%' },
  });
})();
