/* ============================================================
   READY AIDERS FOUNDATION — 2026 SITE SCRIPTS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Donation Banner Dismiss ──────────────────────────────────
  const banner = document.getElementById('donationBanner');
  const bannerDismiss = document.getElementById('bannerDismiss');
  if (bannerDismiss && banner) {
    if (sessionStorage.getItem('bannerDismissed')) {
      banner.style.display = 'none';
    }
    bannerDismiss.addEventListener('click', () => {
      banner.style.display = 'none';
      sessionStorage.setItem('bannerDismissed', '1');
    });
  }

  // ── Mobile Nav ───────────────────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const mobileClose = document.getElementById('mobileClose');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }
  if (mobileClose && mobileNav) {
    mobileClose.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  }
  document.querySelectorAll('.nav-mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      if (!mobileNav) return;
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Mobile accordion sections
  document.querySelectorAll('.nav-mobile-section-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const sub = trigger.nextElementSibling;
      const isOpen = sub && sub.style.display !== 'none';
      document.querySelectorAll('.nav-mobile-sub').forEach(s => s.style.display = 'none');
      if (!isOpen && sub) sub.style.display = 'flex';
    });
  });

  // ── Language Toggle ──────────────────────────────────────────
  const langBtns = document.querySelectorAll('.lang-btn');
  langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      langBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (btn.dataset.lang === 'sw') {
        applySwahiliOverrides();
      } else {
        applyEnglishOverrides();
      }
    });
  });

  function applySwahiliOverrides() {
    document.querySelectorAll('[data-sw]').forEach(el => {
      if (!el.dataset.en) el.dataset.en = el.textContent;
      el.textContent = el.dataset.sw;
    });
  }
  function applyEnglishOverrides() {
    document.querySelectorAll('[data-sw]').forEach(el => {
      if (el.dataset.en) el.textContent = el.dataset.en;
    });
  }

  // ── Intersection Observer — fade up & counters ───────────────
  const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-up').forEach(el => fadeObserver.observe(el));

  // ── Counter Animation ────────────────────────────────────────
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

  function animateCounter(el) {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const isDecimal = el.dataset.decimal === 'true';
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      if (isDecimal) {
        el.textContent = prefix + current.toFixed(1) + suffix;
      } else {
        el.textContent = prefix + Math.floor(current).toLocaleString() + suffix;
      }
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = prefix + (isDecimal ? target.toFixed(1) : target.toLocaleString()) + suffix;
    }
    requestAnimationFrame(update);
  }

  // ── Progress Bars ────────────────────────────────────────────
  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fills = entry.target.querySelectorAll('.progress-fill');
        fills.forEach(fill => {
          const w = fill.dataset.width || '0';
          setTimeout(() => { fill.style.width = w + '%'; }, 200);
        });
        progressObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.progress-section').forEach(el => progressObserver.observe(el));

  // ── Accordion ────────────────────────────────────────────────
  document.querySelectorAll('.accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const content = trigger.nextElementSibling;
      const isOpen = trigger.classList.contains('open');
      // Close all
      document.querySelectorAll('.accordion-trigger').forEach(t => {
        t.classList.remove('open');
        t.nextElementSibling.classList.remove('open');
      });
      if (!isOpen) {
        trigger.classList.add('open');
        content.classList.add('open');
      }
    });
  });

  // ── Donation Page Amount Selector ────────────────────────────
  const amountBtns = document.querySelectorAll('.amount-btn[data-amount]');
  const customInput = document.getElementById('customAmount');
  const amountHidden = document.getElementById('donationAmount');

  amountBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      amountBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      if (customInput && btn.dataset.amount === '0') {
        customInput.focus();
      } else if (customInput) {
        customInput.value = '';
      }
      if (amountHidden) amountHidden.value = btn.dataset.amount === '0' ? '' : btn.dataset.amount;
      updateDonationSummary();
    });
  });

  if (customInput) {
    customInput.addEventListener('input', () => {
      amountBtns.forEach(b => b.classList.remove('selected'));
      if (amountHidden) amountHidden.value = customInput.value;
      updateDonationSummary();
    });
  }

  function updateDonationSummary() {
    const amount = parseInt(amountHidden?.value || 0);
    const summaryEl = document.getElementById('donationSummaryAmount');
    if (summaryEl) summaryEl.textContent = 'KSh ' + amount.toLocaleString();
    const impactEl = document.getElementById('donationImpact');
    if (impactEl) {
      if (amount >= 10000) impactEl.textContent = 'Helps underwrite a full support cycle';
      else if (amount >= 5000) impactEl.textContent = 'Supports autism advocacy winners and event needs';
      else if (amount >= 3000) impactEl.textContent = 'Supports digital training for a month';
      else if (amount >= 1500) impactEl.textContent = 'Funds one therapy session';
      else if (amount >= 500) impactEl.textContent = 'Feeds a child for one week';
      else impactEl.textContent = 'Every shilling counts toward dignified care';
    }
  }

  // Payment tab switching
  const paymentTabs = document.querySelectorAll('.payment-tab');
  const paymentPanels = document.querySelectorAll('.payment-panel');
  paymentTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      paymentTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.tab;
      paymentPanels.forEach(p => {
        p.style.display = p.id === 'panel-' + target ? 'block' : 'none';
      });
    });
  });

  // M-Pesa STK Push simulation
  const mpesaForm = document.getElementById('mpesaForm');
  if (mpesaForm) {
    mpesaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const phone = document.getElementById('mpesaPhone')?.value;
      const amount = amountHidden?.value || '500';
      if (!phone) return;

      // Simulate STK push
      const submitBtn = mpesaForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending to your phone...';

      setTimeout(() => {
        submitBtn.textContent = '✓ Check your phone for the M-Pesa prompt';
        submitBtn.style.background = '#1E6B45';

        const pending = document.getElementById('mpesaPending');
        if (pending) pending.style.display = 'block';
      }, 2000);
    });
  }

  // Newsletter form
  document.querySelectorAll('.newsletter-form-el').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.querySelector('input[type="email"]');
      if (!email?.value) return;

      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Subscribing...';
      setTimeout(() => {
        btn.textContent = '✓ You\'re subscribed!';
        btn.style.background = '#1E6B45';
        email.value = '';
        email.placeholder = 'Thank you for joining the Ready Aiders community!';
      }, 1200);
    });
  });

  // ── Volunteer Form ────────────────────────────────────────────
  const volunteerForm = document.getElementById('volunteerForm');
  if (volunteerForm) {
    volunteerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = volunteerForm.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Submitting...';
      setTimeout(() => {
        btn.textContent = '✓ Application received!';
        btn.style.background = '#1E6B45';
        document.getElementById('volunteerSuccess')?.style?.setProperty('display', 'block');
      }, 1500);
    });
  }

  // ── Active nav link ───────────────────────────────────────────
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === path) link.classList.add('active');
  });

});
