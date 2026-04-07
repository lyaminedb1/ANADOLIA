/* ============================================
   ANADOLIA — main.js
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
      if (overlay) { overlay.style.opacity = '1'; }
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
  const hamburger  = document.querySelector('.hamburger');
  const mobileNav  = document.querySelector('.mobile-nav');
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
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => observer.observe(el));
  }

  // ─── Timeline Reveal ───
  const nodeContents = document.querySelectorAll('.node-content');
  if (nodeContents.length) {
    const tObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); tObs.unobserve(e.target); }
      });
    }, { threshold: 0.3 });
    nodeContents.forEach(el => tObs.observe(el));
  }

  // ─── Stat Count-up ───
  const statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length) {
    const countObs = new IntersectionObserver(entries => {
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
        countObs.unobserve(el);
      });
    }, { threshold: 0.5 });
    statNumbers.forEach(el => countObs.observe(el));
  }

  // ─── Review Carousel ───
  const track = document.querySelector('.carousel-track');
  const dots  = document.querySelectorAll('.carousel-dot');
  if (track && dots.length) {
    const cards    = track.querySelectorAll('.review-card');
    const perPage  = window.innerWidth >= 768 ? 2 : 1;
    let current    = 0;
    const total    = Math.ceil(cards.length / perPage);

    const goTo = idx => {
      current = (idx + total) % total;
      const offset = current * (100 / perPage) * perPage;
      track.style.transform = `translateX(-${current * 100 / total}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    };

    dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));
    goTo(0);

    // Auto-play
    let autoplay = setInterval(() => goTo(current + 1), 5000);
    track.closest('.carousel-container')?.addEventListener('mouseenter', () => clearInterval(autoplay));
    track.closest('.carousel-container')?.addEventListener('mouseleave', () => {
      autoplay = setInterval(() => goTo(current + 1), 5000);
    });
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

  // ─── Hero Particles (ember effect) ───
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    window.addEventListener('resize', () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    });

    const particles = Array.from({ length: 22 }, () => ({
      x:    Math.random() * canvas.width,
      y:    canvas.height + Math.random() * 200,
      size: Math.random() * 2.5 + 0.5,
      speedY: Math.random() * 0.6 + 0.3,
      speedX: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.6 + 0.2,
      life:   Math.random(),
    }));

    const animateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.y    -= p.speedY;
        p.x    += p.speedX;
        p.life += 0.003;
        if (p.y < -10) {
          p.y       = canvas.height + 10;
          p.x       = Math.random() * canvas.width;
          p.life    = 0;
          p.opacity = Math.random() * 0.6 + 0.2;
        }
        const fade = Math.sin(p.life * Math.PI);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(181, 118, 42, ${p.opacity * fade})`;
        ctx.fill();
      });
      requestAnimationFrame(animateParticles);
    };
    animateParticles();
  }

  // ─── Galerie Lightbox ───
  const lightbox     = document.getElementById('lightbox');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev  = document.getElementById('lightbox-prev');
  const lightboxNext  = document.getElementById('lightbox-next');
  const galleryItems  = document.querySelectorAll('.gallery-item');
  let currentLightbox = 0;

  if (lightbox && galleryItems.length) {
    const openLightbox = idx => {
      currentLightbox = idx;
      const item = galleryItems[idx];
      document.getElementById('lightbox-label').textContent = item.dataset.label || '';
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    };
    const closeLightbox = () => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    };
    galleryItems.forEach((item, i) => item.addEventListener('click', () => openLightbox(i)));
    lightboxClose?.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
    lightboxPrev?.addEventListener('click', () => openLightbox((currentLightbox - 1 + galleryItems.length) % galleryItems.length));
    lightboxNext?.addEventListener('click', () => openLightbox((currentLightbox + 1) % galleryItems.length));
    document.addEventListener('keydown', e => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') openLightbox((currentLightbox - 1 + galleryItems.length) % galleryItems.length);
      if (e.key === 'ArrowRight') openLightbox((currentLightbox + 1) % galleryItems.length);
    });
  }

});
