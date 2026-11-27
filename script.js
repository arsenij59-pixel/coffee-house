(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ============ REVEAL + STAGGER ============ */
  const revealElements = document.querySelectorAll('.reveal, .reveal-mask');
  const brassLines = document.querySelectorAll('.reveal-line');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el) => {
    // Stagger для карточек меню и первых блюд
    if (el.closest('.menu-grid') || el.closest('.first-time-grid') || el.closest('.atmosphere-grid')) {
      const parent = el.parentElement;
      const siblings = Array.from(parent.children).filter((child) =>
        child.classList.contains('reveal') || child.classList.contains('reveal-mask')
      );
      const index = siblings.indexOf(el);
      el.style.transitionDelay = `${index * 70}ms`;
    }
    revealObserver.observe(el);
  });

  // Латунные линии
  const lineObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          lineObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  brassLines.forEach((line) => lineObserver.observe(line));

  /* ============ ПАРАЛЛАКС HERO ============ */
  const heroImg = document.querySelector('.hero-img');
  const hero = document.querySelector('.hero');

  if (!prefersReducedMotion && heroImg && hero && window.innerWidth > 640) {
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const rect = hero.getBoundingClientRect();
          if (rect.bottom > 0) {
            const scrollProgress = 1 - rect.bottom / (window.innerHeight + rect.height);
            const scale = 1.02 + Math.abs(scrollProgress) * 0.06;
            const translateY = Math.abs(scrollProgress) * 15;
            heroImg.style.transform = `scale(${scale}) translateY(${translateY}px)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  /* ============ ФИЛЬТРЫ МЕНЮ ============ */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const menuCards = document.querySelectorAll('.menu-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      menuCards.forEach((card) => {
        const categories = card.dataset.category ? card.dataset.category.split(' ') : [];
        const show = filter === 'all' || categories.includes(filter);

        if (show) {
          card.classList.remove('hidden');
          // Небольшая анимация появления
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          requestAnimationFrame(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          });
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* ============ ПЕРЕКЛЮЧАТЕЛЬ ДОСТАВКИ ============ */
  const deliveryButtons = document.querySelectorAll('.delivery-btn');
  const deliveryPanels = document.querySelectorAll('.delivery-panel');

  deliveryButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      deliveryButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const target = btn.dataset.delivery;

      deliveryPanels.forEach((panel) => {
        panel.classList.remove('active');
        if (panel.id === `${target}Panel`) {
          panel.classList.add('active');
        }
      });
    });
  });

  /* ============ МОБИЛЬНАЯ ПАНЕЛЬ ============ */
  const mobileBar = document.getElementById('mobileBar');
  let lastScrollY = window.scrollY;
  let barVisible = false;

  function handleMobileBar() {
    if (!mobileBar) return;

    const currentScrollY = window.scrollY;

    // Показываем после 300px
    if (currentScrollY > 300) {
      if (currentScrollY < lastScrollY - 50 && !barVisible) {
        mobileBar.classList.add('show');
        barVisible = true;
      } else if (currentScrollY > lastScrollY + 50 && barVisible) {
        mobileBar.classList.remove('show');
        barVisible = false;
      }
    } else if (barVisible) {
      mobileBar.classList.remove('show');
      barVisible = false;
    }

    lastScrollY = currentScrollY;
  }

  let barTicking = false;
  window.addEventListener('scroll', () => {
    if (!barTicking) {
      window.requestAnimationFrame(() => {
        handleMobileBar();
        barTicking = false;
      });
      barTicking = true;
    }
  });

  /* ============ КАРТА REVEAL ============ */
  const mapContainer = document.querySelector('.contacts-map');
  if (mapContainer) {
    const mapObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            mapObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    mapObserver.observe(mapContainer);
  }
})();
