// Ease out cubic
function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

// Stats count-up animation
function initStatsCounter() {
  const statElements = document.querySelectorAll('.stat-item');
  if (!statElements.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          obs.disconnect(); // run once

          statElements.forEach((el, index) => {
            const target = parseFloat(el.getAttribute('data-target') || '0');
            const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
            const suffix = el.getAttribute('data-suffix') || '';
            const valueDisplay = el.querySelector('.stat-value');

            if (!valueDisplay) return;

            const duration = 1500 + index * 80;
            const startOffset = 480 + index * 90;

            setTimeout(() => {
              const startTime = performance.now();

              function animate(now) {
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easedProgress = easeOutCubic(progress);
                const current = easedProgress * target;

                valueDisplay.textContent = `${current.toFixed(decimals)}${suffix}`;

                if (progress < 1) {
                  requestAnimationFrame(animate);
                } else {
                  valueDisplay.textContent = `${target.toFixed(decimals)}${suffix}`;
                }
              }

              requestAnimationFrame(animate);
            }, startOffset);
          });
        }
      });
    },
    { threshold: 0.25 }
  );

  const footer = document.querySelector('.stats-footer');
  if (footer) {
    observer.observe(footer);
  }
}

// Mobile menu toggle logic
function initMobileMenu() {
  const burgerBtn = document.querySelector('.burger-btn');
  const mobileMenu = document.getElementById('mobile-nav');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-signin');

  if (!burgerBtn || !mobileMenu || !mobileOverlay) return;

  function openMenu() {
    burgerBtn.setAttribute('aria-expanded', 'true');
    mobileMenu.removeAttribute('hidden');
    mobileOverlay.removeAttribute('hidden');
    document.body.classList.add('menu-open');
  }

  function closeMenu() {
    burgerBtn.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('hidden', '');
    mobileOverlay.setAttribute('hidden', '');
    document.body.classList.remove('menu-open');
  }

  function toggleMenu() {
    const isExpanded = burgerBtn.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  burgerBtn.addEventListener('click', toggleMenu);
  mobileOverlay.addEventListener('click', closeMenu);

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && burgerBtn.getAttribute('aria-expanded') === 'true') {
      closeMenu();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 720 && burgerBtn.getAttribute('aria-expanded') === 'true') {
      closeMenu();
    }
  });
}

// Nav link active state toggle
function initNavLinks() {
  const desktopLinks = document.querySelectorAll('.nav-link');
  desktopLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      desktopLinks.forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  const mobileLinks = document.querySelectorAll('.mobile-link');
  mobileLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      mobileLinks.forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
}

// Document Ready
document.addEventListener('DOMContentLoaded', () => {
  initStatsCounter();
  initMobileMenu();
  initNavLinks();
});

