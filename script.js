/* ==========================================================================
   CONVITE 18 ANOS — INTERAÇÕES, CONTAGEM REGRESSIVA, LIGHTBOX & SPARKLES
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- 1. Subtle Disco Sparkle Canvas ---------- */
  const canvas = document.getElementById('sparkle-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = [];
    const count = Math.min(70, Math.floor((width * height) / 22000));

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.5,
        alpha: Math.random(),
        speed: Math.random() * 0.014 + 0.004,
        driftY: -(Math.random() * 0.18 + 0.05),
        pink: Math.random() < 0.18,
      });
    }

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.alpha += p.speed;
        p.y += p.driftY;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        const opacity = (Math.sin(p.alpha) + 1) * 0.35 + 0.08;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.pink
          ? `rgba(255, 92, 162, ${opacity})`
          : `rgba(240, 245, 255, ${opacity})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };
    draw();
  }

  /* ---------- 2. Countdown to Dec 27, 2026 21:00 (BRT -03:00) ---------- */
  const targetDate = new Date('2026-12-27T21:00:00-03:00').getTime();
  const elDays = document.getElementById('cd-days');
  const elHours = document.getElementById('cd-hours');
  const elMins = document.getElementById('cd-mins');
  const elSecs = document.getElementById('cd-secs');

  const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

  const updateCountdown = () => {
    const now = Date.now();
    const diff = targetDate - now;

    if (diff <= 0) {
      if (elDays) elDays.textContent = '00';
      if (elHours) elHours.textContent = '00';
      if (elMins) elMins.textContent = '00';
      if (elSecs) elSecs.textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    if (elDays) elDays.textContent = pad(days);
    if (elHours) elHours.textContent = pad(hours);
    if (elMins) elMins.textContent = pad(mins);
    if (elSecs) elSecs.textContent = pad(secs);
  };

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ---------- 3. Toast Helper & Copy Buttons ---------- */
  const toast = document.getElementById('toast');
  let toastTimer = null;

  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  };

  const copyText = async (text, successMsg) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(successMsg);
    }
  };

  const copyPixBtn = document.getElementById('copy-pix-btn');
  if (copyPixBtn) {
    copyPixBtn.addEventListener('click', () => {
      const key = copyPixBtn.dataset.pix || '53243454824';
      copyText(key, 'Chave Pix (CPF) copiada! ✨');
    });
  }

  const copyAddressBtn = document.getElementById('copy-address-btn');
  if (copyAddressBtn) {
    copyAddressBtn.addEventListener('click', () => {
      copyText(
        'Espaço Tulipa — Av. Hildebrando de Lima, 240 - KM 18 - Osasco, SP',
        'Endereço copiado! 📍'
      );
    });
  }

  /* ---------- 4. Dress Code Filter ---------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const lookCards = Array.from(document.querySelectorAll('.look-card'));

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });

      lookCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  /* ---------- 5. Lightbox Modal (Dress Code + Convite Original) ---------- */
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCaption = document.getElementById('lb-caption');
  const lbClose = document.getElementById('lb-close');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');

  let galleryItems = [];
  let currentIndex = 0;

  const renderLightbox = () => {
    const item = galleryItems[currentIndex];
    if (!item || !lbImg || !lbCaption) return;
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    lbCaption.textContent = item.caption;

    const single = galleryItems.length <= 1;
    lbPrev?.classList.toggle('hidden', single);
    lbNext?.classList.toggle('hidden', single);
  };

  const openLightbox = (items, index = 0) => {
    galleryItems = items;
    currentIndex = index;
    renderLightbox();
    lightbox?.classList.add('open');
    lightbox?.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox?.classList.remove('open');
    lightbox?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  lookCards.forEach((card) => {
    card.addEventListener('click', () => {
      const visibleCards = lookCards.filter((c) => !c.classList.contains('hidden'));
      const items = visibleCards.map((c) => {
        const img = c.querySelector('img');
        const title = c.querySelector('h3')?.textContent || '';
        const desc = c.querySelector('p')?.textContent || '';
        return {
          src: img.getAttribute('src'),
          alt: img.getAttribute('alt') || title,
          caption: `${title} — ${desc}`,
        };
      });
      const idx = visibleCards.indexOf(card);
      openLightbox(items, Math.max(0, idx));
    });
  });

  const openInviteBtn = document.getElementById('open-invite-btn');
  if (openInviteBtn) {
    openInviteBtn.addEventListener('click', () => {
      openLightbox([
        {
          src: 'assets/images/convite.jpg',
          alt: 'Arte original do convite de 18 anos',
          caption: 'Happy Birthday! 18 Anos — Domingo, 27 de Dezembro às 21:00 • Espaço Tulipa',
        },
      ]);
    });
  }

  lbClose?.addEventListener('click', closeLightbox);
  lbPrev?.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    renderLightbox();
  });
  lbNext?.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % galleryItems.length;
    renderLightbox();
  });

  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft' && galleryItems.length > 1) {
      currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
      renderLightbox();
    }
    if (e.key === 'ArrowRight' && galleryItems.length > 1) {
      currentIndex = (currentIndex + 1) % galleryItems.length;
      renderLightbox();
    }
  });

  /* ---------- 6. Scroll Reveal ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }
})();
