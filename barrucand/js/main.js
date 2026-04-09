/* ============================================
   BARRUCAND — main.js
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ─── Page Transition ───
  const overlay = document.querySelector('.page-overlay');
  if (overlay) {
    overlay.style.opacity = '0';
    setTimeout(() => overlay.style.transition = 'opacity 0.4s ease', 50);
  }
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('http')) return;
    link.addEventListener('click', e => {
      e.preventDefault();
      if (overlay) overlay.style.opacity = '1';
      setTimeout(() => window.location.href = href, 400);
    });
  });

  // ─── Custom Cursor ───
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (dot && ring) {
    let mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    const animateCursor = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      dot.style.left  = mx + 'px';
      dot.style.top   = my + 'px';
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
      requestAnimationFrame(animateCursor);
    };
    animateCursor();
  }

  // ─── Navbar Scroll ───
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    });
  }

  // ─── Hamburger Menu ───
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ─── Scroll Reveal ───
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (revealEls.length) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => obs.observe(el));
  }

  // ─── Timeline Reveal ───
  const nodeContents = document.querySelectorAll('.node-content');
  if (nodeContents.length) {
    const tObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); tObs.unobserve(e.target); }
      });
    }, { threshold: 0.25 });
    nodeContents.forEach(el => tObs.observe(el));
  }

  // ─── Stat Count-up ───
  const statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length) {
    const cObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el  = e.target;
        const end = parseFloat(el.dataset.target);
        const dec = el.dataset.decimals || 0;
        const dur = 1800;
        const step = 16;
        const steps = dur / step;
        let current = 0;
        const increment = end / steps;
        const timer = setInterval(() => {
          current += increment;
          if (current >= end) { current = end; clearInterval(timer); }
          el.textContent = dec > 0 ? current.toFixed(dec) : Math.floor(current).toLocaleString('fr-FR');
        }, step);
        cObs.unobserve(el);
      });
    }, { threshold: 0.5 });
    statNumbers.forEach(el => cObs.observe(el));
  }

  // ─── Floating CTA ───
  const floatCta = document.querySelector('.floating-cta');
  if (floatCta) {
    window.addEventListener('scroll', () => {
      floatCta.classList.toggle('visible', window.scrollY > 300);
    });
  }

  // ─── Active Nav Link ───
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // ─── Hero Particles (subtle dust / light motes for legal theme) ───
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    window.addEventListener('resize', () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    });

    const particles = Array.from({ length: 28 }, () => ({
      x:      Math.random() * canvas.width,
      y:      Math.random() * canvas.height,
      size:   Math.random() * 1.8 + 0.4,
      speedY: (Math.random() - 0.5) * 0.25,
      speedX: (Math.random() - 0.5) * 0.2,
      opacity: Math.random() * 0.45 + 0.1,
      phase:  Math.random() * Math.PI * 2,
    }));

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = Date.now() * 0.001;
      particles.forEach(p => {
        p.y += p.speedY;
        p.x += p.speedX;
        if (p.y < -5)  p.y = canvas.height + 5;
        if (p.y > canvas.height + 5) p.y = -5;
        if (p.x < -5)  p.x = canvas.width + 5;
        if (p.x > canvas.width + 5)  p.x = -5;
        const alpha = p.opacity * (0.5 + 0.5 * Math.sin(t + p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(184, 150, 46, ${alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(animate);
    };
    animate();
  }

});
