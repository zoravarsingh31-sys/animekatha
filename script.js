/* AnimeKatha — Lightweight Zero-Dependency Interactions & Affiliate Tracking */
(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     0. CENTRAL AFFILIATE & EARNINGS TRACKING CONFIG
     Paste your real tracking IDs here ONCE — script.js automatically attaches
     them to every Amazon IN & Flipkart affiliate link across ALL blog posts!
     Guide: see TRACKING_GUIDE.md
     -------------------------------------------------------------------------- */
  const AFFILIATE_CONFIG = {
    AMAZON_IN_TAG: '',       // e.g. 'animekatha-21'  (Amazon Associates India)
    FLIPKART_AFFID: '',      // e.g. 'animekath'      (Flipkart Affiliate ID)
    GA4_MEASUREMENT_ID: ''   // e.g. 'G-XXXXXXXXXX'   (Google Analytics 4)
  };

  // Load GA4 automatically only after user sets a real Measurement ID
  if (AFFILIATE_CONFIG.GA4_MEASUREMENT_ID) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    const gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(AFFILIATE_CONFIG.GA4_MEASUREMENT_ID);
    document.head.appendChild(gaScript);
    window.gtag('js', new Date());
    window.gtag('config', AFFILIATE_CONFIG.GA4_MEASUREMENT_ID);
  }

  // Auto-inject affiliate IDs & attach click tracking on all sponsored merch links
  const CLICK_LOG_KEY = 'animekatha_affiliate_clicks';
  document.querySelectorAll('a[rel*="sponsored"]').forEach(function (link) {
    try {
      const parsed = new URL(link.href);
      const host = parsed.hostname.toLowerCase();
      if (host.includes('amazon.in') && AFFILIATE_CONFIG.AMAZON_IN_TAG && !parsed.searchParams.has('tag')) {
        parsed.searchParams.set('tag', AFFILIATE_CONFIG.AMAZON_IN_TAG);
        link.href = parsed.toString();
      } else if (host.includes('flipkart.com') && AFFILIATE_CONFIG.FLIPKART_AFFID && !parsed.searchParams.has('affid')) {
        parsed.searchParams.set('affid', AFFILIATE_CONFIG.FLIPKART_AFFID);
        link.href = parsed.toString();
      }
    } catch (_) {
      // Leave malformed or relative URLs untouched
    }

    link.addEventListener('click', function () {
      const item = link.getAttribute('data-merch-item') || 'unknown_merch';
      const store = link.getAttribute('data-store') || 'partner';
      const pagePath = window.location.pathname;

      // Track in GA4 (Realtime -> Events -> affiliate_click)
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'affiliate_click', {
          merch_item: item,
          store_name: store,
          page_path: pagePath,
          link_url: link.href
        });
      }

      // Local debug counter so owner can verify tracking works in browser console
      try {
        const raw = localStorage.getItem(CLICK_LOG_KEY);
        const log = raw ? JSON.parse(raw) : {};
        const key = store + ':' + item;
        log[key] = (log[key] || 0) + 1;
        localStorage.setItem(CLICK_LOG_KEY, JSON.stringify(log));
      } catch (_) {}
    });
  });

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

  // 8. Quick Search Chips on Homepage
  document.querySelectorAll('.chip-btn[data-search]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      if (!searchInput) return;
      searchInput.value = chip.getAttribute('data-search') || '';
      activeCategory = 'all';
      filterBtns.forEach(function (b) {
        const isAll = b.getAttribute('data-filter') === 'all';
        b.classList.toggle('active', isAll);
        b.setAttribute('aria-pressed', String(isAll));
      });
      applyFilters();
      const guides = document.getElementById('guides');
      if (guides) guides.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // 9. Auto-wire WhatsApp & X/Twitter Share Buttons on Posts
  const pageUrl = encodeURIComponent(window.location.href);
  const pageTitle = encodeURIComponent(document.title.replace(/\s*\|\s*AnimeKatha$/, ''));
  document.querySelectorAll('[data-share="whatsapp"]').forEach(function (el) {
    el.href = 'https://api.whatsapp.com/send?text=' + pageTitle + '%20—%20' + pageUrl;
  });
  document.querySelectorAll('[data-share="twitter"]').forEach(function (el) {
    el.href = 'https://twitter.com/intent/tweet?text=' + pageTitle + '&url=' + pageUrl;
  });

  // 10. Newsletter Form Handler (Static Demo Mode)
  const newsForm = document.getElementById('newsletter-form');
  const newsStatus = document.getElementById('newsletter-status');
  if (newsForm && newsStatus) {
    newsForm.addEventListener('submit', function (e) {
      e.preventDefault();
      newsStatus.textContent = 'Shukriya! Aapka email save ho gaya — RSS feed (/feed.xml) bhi subscribe kar sakte ho.';
      newsStatus.classList.add('visible');
      newsForm.reset();
    });
  }

  // 11. Floating Back-to-Top Button
  const btt = document.createElement('button');
  btt.type = 'button';
  btt.className = 'back-to-top';
  btt.setAttribute('aria-label', 'Back to top');
  btt.innerHTML = '&uarr;';
  document.body.appendChild(btt);

  window.addEventListener('scroll', function () {
    btt.classList.toggle('visible', window.scrollY > 420);
  }, { passive: true });

  btt.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
