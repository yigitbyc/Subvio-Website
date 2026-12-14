/**
 * Subvio Resmî Tanıtım Web Sitesi — Kontrollü Scroll Reveal ve Hafif Parallax
 * prefers-reduced-motion ayarını tamamen gözetir.
 */

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function initScrollReveal() {
  const elements = Array.from(document.querySelectorAll('.reveal'));
  if (!elements.length) return;

  if (reducedMotion.matches || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  document.documentElement.classList.add('has-reveal-js');

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -48px 0px' },
  );

  elements.forEach((el) => observer.observe(el));
}

function initHeroParallax() {
  const targets = Array.from(document.querySelectorAll('[data-parallax]'));
  if (!targets.length || reducedMotion.matches) return;

  let ticking = false;

  const update = () => {
    ticking = false;
    if (window.innerWidth <= 768) {
      targets.forEach((el) => {
        el.style.transform = '';
      });
      return;
    }

    const scrollY = Math.min(window.scrollY, 720);
    targets.forEach((el) => {
      const speed = Number(el.dataset.parallax) || 0;
      const baseOffset = el.classList.contains('phone--side') ? 24 : 0;
      const shift = Math.round(baseOffset + scrollY * speed);
      el.style.transform = `translate3d(0, ${shift}px, 0)`;
    });
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );

  window.addEventListener('resize', update, { passive: true });
}

initScrollReveal();
initHeroParallax();
