/* ============================================================
   Justine Mark Gahi — Portfolio
   Interactivity & motion
   ============================================================ */
(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById('preloader');
  function hidePreloader() {
    if (!preloader) return;
    preloader.classList.add('loaded');
    setTimeout(() => preloader.remove(), 1100);
  }
  window.addEventListener('load', hidePreloader);
  setTimeout(hidePreloader, 3000); // fallback

  /* ---------- Theme toggle ---------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem('theme', theme); } catch (e) { /* ignore */ }
  }
  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem('theme'); } catch (e) { /* ignore */ }
    if (saved) {
      applyTheme(saved);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      applyTheme('dark');
    } else {
      applyTheme('light');
    }
  }
  initTheme();
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  /* ---------- Navbar scroll state ---------- */
  const navbar = document.getElementById('navbar');
  const backToTop = document.querySelector('.back-to-top');
  function onScroll() {
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle('scrolled', y > 50);
    if (backToTop) backToTop.classList.toggle('show', y > 600);
    updateScrollSpy();
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      hamburger.classList.toggle('active', open);
      hamburger.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      })
    );
  }

  /* ---------- Hero slider (crossfade + Ken Burns) ---------- */
  const slides = Array.from(document.querySelectorAll('.slide'));
  const heroSlideshow = slides.length > 0;
  let slideIndex = 0;
  if (heroSlideshow && !reduceMotion) {
    slides[0].classList.add('active');
    setInterval(() => {
      const next = (slideIndex + 1) % slides.length;
      slides[slideIndex].classList.remove('active');
      slides[next].classList.add('active');
      slideIndex = next;
    }, 3600);
  } else if (heroSlideshow) {
    slides[0].classList.add('active');
  }

  /* ---------- Typing effect ---------- */
  const typedEl = document.getElementById('typed');
  const roles = ['Web Developer', 'Mobile Developer', 'Cloud Engineer', 'Automation Specialist'];
  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;
  if (typedEl && !reduceMotion) {
    function tick() {
      const word = roles[roleIdx];
      typedEl.textContent = word.slice(0, charIdx);
      if (!deleting) {
        if (charIdx < word.length) { charIdx++; setTimeout(tick, 90); }
        else { deleting = true; setTimeout(tick, 2000); }
      } else {
        if (charIdx > 0) { charIdx--; setTimeout(tick, 45); }
        else { deleting = false; roleIdx = (roleIdx + 1) % roles.length; setTimeout(tick, 350); }
      }
    }
    tick();
  } else if (typedEl) {
    typedEl.textContent = roles[0];
  }

  /* ---------- Custom cursor ---------- */
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');
  if (cursorDot && cursorRing && !isTouch && !reduceMotion) {
    document.body.classList.add('cursor-on');
    let mx = 0, my = 0, rx = 0, ry = 0;
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      cursorDot.style.left = mx + 'px';
      cursorDot.style.top = my + 'px';
    });
    (function ring() {
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      cursorRing.style.left = rx + 'px';
      cursorRing.style.top = ry + 'px';
      requestAnimationFrame(ring);
    })();
    const hoverTargets = 'a, button, .service-card, .project-card, .tech-badge, input, textarea';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(hoverTargets)) cursorRing.classList.add('grow');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(hoverTargets)) cursorRing.classList.remove('grow');
    });
  }

  /* ---------- Particle network ---------- */
  const canvas = document.getElementById('particles');
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext('2d');
    let nodes = [];
    const mouse = { x: null, y: null };
    let w = 0, h = 0;

    function sizeCanvas() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
      const count = Math.min(70, Math.floor((w * h) / 22000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.6 + 0.8,
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const linkDist = 130;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(148, 211, 255, 0.7)';
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x, dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = 'rgba(34, 211, 238, ' + (0.28 * (1 - dist / linkDist)) + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        if (mouse.x !== null && mouse.y !== null) {
          const dx = n.x - mouse.x, dy = n.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 160) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = 'rgba(34, 211, 238, ' + (0.4 * (1 - dist / 160)) + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }

    window.addEventListener('resize', sizeCanvas);
    canvas.addEventListener('mousemove', (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    });
    canvas.addEventListener('mouseleave', () => { mouse.x = mouse.y = null; });

    sizeCanvas();
    draw();
  }

  /* ---------- Scroll reveal + stagger ---------- */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  revealEls.forEach((el) => {
    const parent = el.parentElement;
    const siblings = Array.from(parent ? parent.children : [])
      .filter((c) => c.classList && c.classList.contains('reveal'));
    const idx = siblings.indexOf(el);
    el.style.setProperty('--d', Math.min(idx * 120, 900) + 'ms');
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach((el) => io.observe(el));

  /* ---------- Animated counters ---------- */
  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10) || 0;
    const suffix = el.dataset.suffix || '';
    const dur = 1600;
    const start = performance.now();
    function step(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const stats = document.querySelector('.stats');
  if (stats) {
    const statsIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          stats.querySelectorAll('.stat-num').forEach(animateCounter);
          statsIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    statsIO.observe(stats);
  }

  /* ---------- Proficiency bars ---------- */
  const proficiency = document.querySelector('.proficiency');
  if (proficiency) {
    const barsIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          proficiency.querySelectorAll('.bar-fill').forEach((bar) => {
            bar.style.width = bar.dataset.width + '%';
          });
          barsIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    barsIO.observe(proficiency);
  }

  /* ---------- Scroll spy ---------- */
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
  function updateScrollSpy() {
    const pos = window.scrollY + 120;
    let current = 'home';
    document.querySelectorAll('section[id]').forEach((sec) => {
      if (pos >= sec.offsetTop) current = sec.id;
    });
    navAnchors.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }

  /* ---------- Contact form ---------- */
  const form = document.getElementById('contact-form');
  if (form) {
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const name = form.querySelector('#name');
      const email = form.querySelector('#email');
      const message = form.querySelector('#message');

      [name, email, message].forEach((f) => f.closest('.form-field').classList.remove('error'));

      if (!name.value.trim()) { name.closest('.form-field').classList.add('error'); valid = false; }
      if (!email.value.trim() || !emailRe.test(email.value.trim())) { email.closest('.form-field').classList.add('error'); valid = false; }
      if (!message.value.trim()) { message.closest('.form-field').classList.add('error'); valid = false; }

      if (!valid) return;

      const success = document.getElementById('form-success');
      success.classList.add('show');
      form.reset();
      setTimeout(() => success.classList.remove('show'), 6000);
    });
  }

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  onScroll();
})();
