/* ============================================================
   TGV WORLDWIDE HOLIDAYS — main.js
   Consolidated JavaScript: Nav, Animations, Forms, Lightbox
   ============================================================ */

'use strict';

/* ─────────────────────────────────────────────────────────── */
/*  NAVBAR — scroll behaviour & mobile toggle                  */
/* ─────────────────────────────────────────────────────────── */
(function initNavbar() {
  const navbar     = document.getElementById('navbar');
  const hamburger  = document.getElementById('hamburger');
  const mobileNav  = document.getElementById('mobileNav');
  const mobileLinks = document.querySelectorAll('.nav-mobile a');

  if (!navbar) return;

  /* Scroll: add .scrolled class */
  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    updateBackToTop();
    highlightActiveNavLink();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  /* Mobile nav toggle */
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      const isOpen = mobileNav.classList.contains('open');
      hamburger.classList.toggle('open', !isOpen);
      mobileNav.classList.toggle('open', !isOpen);
      document.body.style.overflow = isOpen ? '' : 'hidden';
    });

    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    /* Close on outside click */
    mobileNav.addEventListener('click', function (e) {
      if (e.target === mobileNav) {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      }
    });

    /* Close on Escape key */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  /* Active nav link based on scroll position (home page only) */
  function highlightActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    if (!sections.length) return;

    const scrollY = window.scrollY;
    let current = '';

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - 120;
      if (scrollY >= sectionTop) current = section.id;
    });

    document.querySelectorAll('.nav-links a').forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current ||
          link.getAttribute('href').endsWith('#' + current)) {
        link.classList.add('active');
      }
    });
  }
})();

/* ─────────────────────────────────────────────────────────── */
/*  BACK TO TOP BUTTON                                         */
/* ─────────────────────────────────────────────────────────── */
function updateBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  btn.classList.toggle('visible', window.scrollY > 400);
}

(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ─────────────────────────────────────────────────────────── */
/*  SCROLL REVEAL ANIMATION                                    */
/* ─────────────────────────────────────────────────────────── */
(function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  function reveal() {
    const triggerBottom = window.innerHeight * 0.88;
    revealEls.forEach(function (el) {
      const top = el.getBoundingClientRect().top;
      if (top < triggerBottom) el.classList.add('visible');
    });
  }

  window.addEventListener('scroll', reveal, { passive: true });
  reveal(); // run on load
})();

/* ─────────────────────────────────────────────────────────── */
/*  GALLERY LIGHTBOX                                           */
/* ─────────────────────────────────────────────────────────── */
(function initLightbox() {
  const overlay   = document.getElementById('lightboxOverlay');
  const lightImg  = document.getElementById('lightboxImg');
  const closeBtn  = document.getElementById('lightboxClose');

  if (!overlay || !lightImg) return;

  document.querySelectorAll('[data-lightbox]').forEach(function (item) {
    item.addEventListener('click', function () {
      const src = item.getAttribute('data-lightbox');
      const alt = item.getAttribute('data-alt') || '';
      lightImg.src = src;
      lightImg.alt = alt;
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    lightImg.src = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeLightbox();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });
})();

/* ─────────────────────────────────────────────────────────── */
/*  TOAST NOTIFICATION                                         */
/* ─────────────────────────────────────────────────────────── */
function showToast(title, message, duration) {
  duration = duration || 4000;
  const toast     = document.getElementById('toast');
  const toastTitle = document.getElementById('toastTitle');
  const toastMsg  = document.getElementById('toastMsg');

  if (!toast) return;

  if (toastTitle) toastTitle.textContent = title;
  if (toastMsg)   toastMsg.textContent   = message;

  toast.classList.add('show');
  setTimeout(function () {
    toast.classList.remove('show');
  }, duration);
}

/* ─────────────────────────────────────────────────────────── */
/*  CONTACT FORM                                               */
/* ─────────────────────────────────────────────────────────── */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const btn  = form.querySelector('[type="submit"]');
    const orig = btn ? btn.textContent : '';

    if (btn) {
      btn.textContent = 'Sending…';
      btn.disabled    = true;
    }

    // Simulate API call (replace with real endpoint)
    setTimeout(function () {
      showToast('Message Sent!', 'We will get back to you within 24 hours.');
      form.reset();
      if (btn) {
        btn.textContent = orig;
        btn.disabled    = false;
      }
    }, 1500);
  });
})();

/* ─────────────────────────────────────────────────────────── */
/*  PAYMENT FORM                                               */
/* ─────────────────────────────────────────────────────────── */
(function initPaymentForm() {
  const form   = document.getElementById('paymentForm');
  const options = document.querySelectorAll('.payment-option');

  /* Payment method toggle */
  options.forEach(function (opt) {
    opt.addEventListener('click', function () {
      options.forEach(function (o) { o.classList.remove('active'); });
      opt.classList.add('active');

      const method = opt.getAttribute('data-method');
      document.querySelectorAll('[data-payment-fields]').forEach(function (fields) {
        fields.style.display = fields.getAttribute('data-payment-fields') === method ? '' : 'none';
      });
    });
  });

  /* Select first option by default */
  if (options.length) options[0].click();

  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const btn  = form.querySelector('[type="submit"]');
    const orig = btn ? btn.textContent : '';

    if (btn) {
      btn.textContent = 'Processing…';
      btn.disabled    = true;
    }

    setTimeout(function () {
      showToast('Payment Initiated!', 'Your booking request has been received. Our team will confirm shortly.');
      form.reset();
      if (options.length) options[0].click();
      if (btn) {
        btn.textContent = orig;
        btn.disabled    = false;
      }
    }, 2000);
  });
})();

/* ─────────────────────────────────────────────────────────── */
/*  CUSTOMIZE JOURNEY TAG SELECTION                            */
/* ─────────────────────────────────────────────────────────── */
(function initTags() {
  document.querySelectorAll('.tag').forEach(function (tag) {
    tag.addEventListener('click', function () {
      tag.classList.toggle('selected');
      if (tag.classList.contains('selected')) {
        tag.style.backgroundColor = 'var(--color-primary)';
        tag.style.color           = '#fff';
      } else {
        tag.style.backgroundColor = '';
        tag.style.color           = '';
      }
    });
  });
})();

/* ─────────────────────────────────────────────────────────── */
/*  HERO IMAGE PARALLAX (subtle)                               */
/* ─────────────────────────────────────────────────────────── */
(function initParallax() {
  const heroImages = document.querySelectorAll('.hero-img-main, .hero-img-secondary, .hero-img-accent');
  if (!heroImages.length) return;

  window.addEventListener('scroll', function () {
    const scrollY = window.scrollY;
    heroImages.forEach(function (img, i) {
      const speed  = (i + 1) * 0.04;
      const dir    = i % 2 === 0 ? 1 : -1;
      img.style.transform = 'translateY(' + (scrollY * speed * dir) + 'px)';
    });
  }, { passive: true });
})();

/* ─────────────────────────────────────────────────────────── */
/*  SMOOTH ANCHOR SCROLLING (for same-page links)             */
/* ─────────────────────────────────────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').slice(1);
      if (!targetId) return;

      const target = document.getElementById(targetId);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();

/* ─────────────────────────────────────────────────────────── */
/*  ACTIVE PAGE LINK IN NAVBAR (multi-page)                   */
/* ─────────────────────────────────────────────────────────── */
(function markActivePageLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage || href === './' + currentPage) {
      link.classList.add('active');
    }
  });
})();
