/* AnimeKatha — Lightweight Zero-Dependency Interactions */
(function () {
  'use strict';

  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById('nav-toggle');
  const siteNav = document.getElementById('site-nav');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      const isOpen = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    siteNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        siteNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && siteNav.classList.contains('open')) {
        siteNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.focus();
      }
    });
  }

  // 2. Homepage Live Search & Category Filtering
  const searchInput = document.getElementById('post-search');
  const searchClear = document.getElementById('search-clear');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const postCards = document.querySelectorAll('#posts-grid .post-card');
  const emptyState = document.getElementById('empty-state');
  const resultsCount = document.getElementById('results-count');
  const resetFilterBtn = document.getElementById('reset-filters');
  const merchSection = document.getElementById('merch-picks');

  let activeCategory = 'all';

  function applyFilters() {
    if (!postCards.length) return;
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    let visible = 0;

    if (searchClear) {
      searchClear.classList.toggle('visible', query.length > 0);
    }

    postCards.forEach(function (card) {
      const cat = (card.getAttribute('data-category') || '').toLowerCase();
      const title = (card.getAttribute('data-title') || card.textContent || '').toLowerCase();
      const keywords = (card.getAttribute('data-keywords') || '').toLowerCase();

      const catMatch = activeCategory === 'all' || cat === activeCategory;
      const queryMatch = !query || title.includes(query) || keywords.includes(query) || cat.includes(query);
      const show = catMatch && queryMatch;

      card.classList.toggle('hidden', !show);
      if (show) visible += 1;
    });

    if (resultsCount) {
      if (activeCategory === 'merch') {
        resultsCount.textContent = visible > 0
          ? visible + ' Merch guide' + (visible > 1 ? 's' : '') + ' + curated picks'
          : 'Curated merch picks below';
      } else {
        resultsCount.textContent = visible + ' guide' + (visible === 1 ? '' : 's') + ' live';
      }
    }

    if (emptyState) {
      const hideEmptyForMerch = activeCategory === 'merch' && !query && merchSection;
      emptyState.classList.toggle('visible', visible === 0 && !hideEmptyForMerch);
    }

    if (merchSection) {
      const highlight = activeCategory === 'merch';
      merchSection.style.borderColor = highlight ? 'rgba(255, 46, 85, 0.55)' : '';
    }
  }

  if (filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCategory = (btn.getAttribute('data-filter') || 'all').toLowerCase();
        filterBtns.forEach(function (b) {
          const isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-pressed', String(isActive));
        });
        applyFilters();
        if (activeCategory === 'merch' && merchSection) {
          merchSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  if (searchClear) {
    searchClear.addEventListener('click', function () {
      searchInput.value = '';
      searchInput.focus();
      applyFilters();
    });
  }

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener('click', function () {
      if (searchInput) searchInput.value = '';
      activeCategory = 'all';
      filterBtns.forEach(function (b) {
        const isAll = b.getAttribute('data-filter') === 'all';
        b.classList.toggle('active', isAll);
        b.setAttribute('aria-pressed', String(isAll));
      });
      applyFilters();
    });
  }

  // Handle URL hash shortcuts like index.html#watch-orders
  if (window.location.hash && filterBtns.length) {
    const hashCat = window.location.hash.replace('#', '').toLowerCase();
    const targetBtn = Array.from(filterBtns).find(function (b) {
      return b.getAttribute('data-filter') === hashCat;
    });
    if (targetBtn) {
      targetBtn.click();
    }
  }

  applyFilters();

  // 3. Reading Progress Bar (Articles)
  const progressBar = document.getElementById('read-progress');
  if (progressBar) {
    window.addEventListener('scroll', function () {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      progressBar.style.width = pct.toFixed(1) + '%';
    }, { passive: true });
  }

  // 4. Copy Share Link Button (Articles)
  const shareBtn = document.getElementById('copy-share-btn');
  if (shareBtn) {
    shareBtn.addEventListener('click', function () {
      const url = window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          shareBtn.textContent = 'Link Copied!';
          setTimeout(function () { shareBtn.textContent = 'Share Guide'; }, 2000);
        }).catch(function () {
          shareBtn.textContent = 'Copy from address bar';
        });
      } else {
        shareBtn.textContent = 'Copy from address bar';
      }
    });
  }

  // 5. Fallback for any external hero/card image that fails after load
  document.querySelectorAll('img[data-fallback]').forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) {
      img.parentElement && img.parentElement.classList.add('img-failed');
      img.remove();
    }
    img.addEventListener('error', function () {
      img.parentElement && img.parentElement.classList.add('img-failed');
      img.remove();
    });
  });

  // 6. Contact Form Handler (Static Site Demo Mode)
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const nameVal = (document.getElementById('contact-name') || {}).value || 'Anime Fan';
      formStatus.textContent = 'Shukriya ' + nameVal.trim() + '! Aapka message record ho gaya hai. Static hosting par form backend (Formspree/Netlify Forms) connect karte hi emails direct inbox mein aayenge.';
      formStatus.classList.add('visible');
      contactForm.reset();
    });
  }

  // 7. AdSense-Ready Cookie Notice Banner
  const cookieBanner = document.getElementById('cookie-banner');
  const cookieAccept = document.getElementById('cookie-accept');
  const cookieDismiss = document.getElementById('cookie-dismiss');
  const CONSENT_KEY = 'animekatha_cookie_consent';

  if (cookieBanner) {
    let saved = null;
    try {
      saved = localStorage.getItem(CONSENT_KEY);
    } catch (_) {
      saved = null;
    }
    if (!saved) {
      cookieBanner.classList.add('visible');
      document.body.classList.add('cookie-open');
    }
    function closeBanner(choice) {
      try {
        localStorage.setItem(CONSENT_KEY, choice);
      } catch (_) {}
      cookieBanner.classList.remove('visible');
      document.body.classList.remove('cookie-open');
    }
    if (cookieAccept) cookieAccept.addEventListener('click', function () { closeBanner('accepted'); });
    if (cookieDismiss) cookieDismiss.addEventListener('click', function () { closeBanner('essential'); });
  }
})();
