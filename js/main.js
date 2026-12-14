/**
 * Subvio Resmî Tanıtım Web Sitesi — Ana Etkileşim Modülü
 * Harici bağlantı değişkenleri tek merkezden yönetilir (sahte bağlantı kullanılmaz).
 */

export const SUBVIO_LINKS = {
  // Google Play mağaza sayfası yayınlandığında bağlantıyı buraya ekleyin:
  // Örnek: 'https://play.google.com/store/apps/details?id=com.subvio.app'
  googlePlay: '',
  privacy: '',
  terms: '',
  contact: '',
};

const INFO_CONTENT = {
  privacy: {
    title: 'Gizlilik Politikası',
    paragraphs: [
      'Subvio hesap açma, e-posta veya bulut girişi gerektirmez. Görevleriniz, günlük rotanız, odak süreleriniz ve profil tercihleriniz yalnızca kendi cihazınızda (localStorage ve Android yerel depolama) saklanır.',
      'Uygulama üçüncü parti analitik, takipçi veya reklam servisi içermez; kişisel verileriniz harici sunuculara gönderilmez.',
    ],
  },
  terms: {
    title: 'Kullanım Koşulları',
    paragraphs: [
      'Subvio v1.0, bireysel günlük planlama ve odak zamanlayıcı kullanımı için geliştirilmiş bir Android uygulamasıdır.',
      'Uygulama tüm verileri cihaz içinde tuttuğundan cihaz sıfırlama veya uygulama kaldırma işlemlerinde yerel verilerin sorumluluğu kullanıcıya aittir.',
    ],
  },
  contact: {
    title: 'İletişim',
    paragraphs: [
      'Subvio destek ve geri bildirim kanalları uygulama mağaza yayınıyla birlikte bu alanda paylaşılacaktır.',
      'Yayına almadan önce js/main.js dosyasındaki SUBVIO_LINKS.contact alanına resmî e-posta veya iletişim bağlantınızı ekleyebilirsiniz.',
    ],
  },
};

function initHeader() {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 16);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const setMenuOpen = (open) => {
    if (!toggle || !mobileMenu) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
    mobileMenu.hidden = !open;
  };

  toggle?.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
  });

  mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenuOpen(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) setMenuOpen(false);
  });

  // Aktif bölüm navigasyon vurgusu
  const navItems = Array.from(document.querySelectorAll('.nav-links__item'));
  const sections = navItems
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navItems.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    );
    sections.forEach((sec) => observer.observe(sec));
  }
}

function initDownloadLinks() {
  const playBtn = document.getElementById('google-play-btn');
  const statusEl = document.getElementById('download-status');
  const url = SUBVIO_LINKS.googlePlay.trim();

  if (playBtn && url) {
    playBtn.href = url;
    playBtn.target = '_blank';
    playBtn.rel = 'noopener noreferrer';
    return;
  }

  playBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    if (!statusEl) return;
    statusEl.textContent =
      'Subvio Google Play mağaza bağlantısı yayınlandığında burada aktif olacaktır.';
    statusEl.hidden = false;
  });
}

function initGalleryControls() {
  const track = document.getElementById('showcase-track');
  const prevBtn = document.getElementById('gallery-prev');
  const nextBtn = document.getElementById('gallery-next');
  if (!track || !prevBtn || !nextBtn) return;

  const scrollStep = () => Math.max(260, Math.round(track.clientWidth * 0.65));

  prevBtn.addEventListener('click', () => {
    track.scrollBy({ left: -scrollStep(), behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    track.scrollBy({ left: scrollStep(), behavior: 'smooth' });
  });
}

function initAccordion() {
  const root = document.getElementById('faq-accordion');
  if (!root) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const triggers = Array.from(root.querySelectorAll('.accordion__trigger'));

  const setPanelState = (trigger, open) => {
    const panelId = trigger.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;

    trigger.setAttribute('aria-expanded', String(open));

    if (reducedMotion.matches) {
      panel.hidden = !open;
      panel.style.height = '';
      panel.style.opacity = '';
      return;
    }

    if (open) {
      panel.hidden = false;
      const targetHeight = panel.scrollHeight;
      panel.style.height = '0px';
      panel.style.opacity = '0';
      panel.offsetHeight; // reflow
      panel.style.height = `${targetHeight}px`;
      panel.style.opacity = '1';
      panel.addEventListener(
        'transitionend',
        () => {
          if (trigger.getAttribute('aria-expanded') === 'true') {
            panel.style.height = '';
          }
        },
        { once: true },
      );
    } else {
      panel.style.height = `${panel.scrollHeight}px`;
      panel.style.opacity = '1';
      panel.offsetHeight; // reflow
      panel.style.height = '0px';
      panel.style.opacity = '0';
      panel.addEventListener(
        'transitionend',
        () => {
          if (trigger.getAttribute('aria-expanded') === 'false') {
            panel.hidden = true;
            panel.style.height = '';
          }
        },
        { once: true },
      );
    }
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      triggers.forEach((other) => {
        if (other !== trigger && other.getAttribute('aria-expanded') === 'true') {
          setPanelState(other, false);
        }
      });
      setPanelState(trigger, !isExpanded);
    });
  });
}

function initInfoDialog() {
  const dialog = document.getElementById('info-dialog');
  const titleEl = document.getElementById('info-dialog-title');
  const bodyEl = document.getElementById('info-dialog-body');
  const closeBtn = document.getElementById('info-dialog-close');
  if (!dialog || !titleEl || !bodyEl) return;

  const openInfo = (key) => {
    const externalUrl = SUBVIO_LINKS[key]?.trim();
    if (externalUrl) {
      window.open(externalUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    const content = INFO_CONTENT[key];
    if (!content) return;

    titleEl.textContent = content.title;
    bodyEl.replaceChildren(
      ...content.paragraphs.map((text) => {
        const p = document.createElement('p');
        p.textContent = text;
        return p;
      }),
    );

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  };

  document.querySelectorAll('[data-info-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openInfo(btn.dataset.infoModal));
  });

  closeBtn?.addEventListener('click', () => dialog.close());

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
}

function initYear() {
  const el = document.getElementById('current-year');
  if (el) el.textContent = String(new Date().getFullYear());
}

initHeader();
initDownloadLinks();
initGalleryControls();
initAccordion();
initInfoDialog();
initYear();
