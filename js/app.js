/* ==========================================================================
   Rehman Ali Tech — Agency Split-Grid Interactive Controller
   Sticky Transparent-to-Solid Navbar, Mobile Drawer, Instant Portfolio Filter,
   Case Study Modal, FAQ Accordion, Static-Safe Contact Form & Subtle Reveals.
   ========================================================================== */

import { PROFILE, CONTACT_CONFIG, PROJECTS } from './data.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function showToast(message) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('is-visible'), 3000);
}

/* 1. Sticky Transparent-to-Solid Header */
function initStickyHeader() {
  const header = $('#site-header');
  if (!header) return;

  const update = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* 2. Mobile Navigation Drawer */
function initMobileDrawer() {
  const btn = $('#mobile-menu-btn');
  const drawer = $('#mobile-drawer');
  const header = $('#site-header');
  if (!btn || !drawer) return;

  const setOpen = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('menu-open', open);
    if (header && open) {
      header.classList.add('is-scrolled');
    } else if (header && !open) {
      header.classList.toggle('is-scrolled', window.scrollY > 36);
    }
  };

  btn.addEventListener('click', () => {
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  $$('a', drawer).forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
    }
  });
}

/* 3. Scroll-Triggered Reveal Choreography (Once-only IntersectionObserver) */
function initScrollReveals() {
  const nodes = $$('.reveal, .reveal-left, .reveal-right, [data-reveal]');
  if (!nodes.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    nodes.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  document.documentElement.classList.add('js-ready');

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
  );

  nodes.forEach((el) => io.observe(el));
}

/* 4. Instant Portfolio Category Filter (Work Page — Zero Preloader) */
function initWorkFilter() {
  const bar = $('#work-filter');
  if (!bar) return;

  const tabs = $$('.filter-tab', bar);
  const cards = $$('.project-card[data-category]');

  const applyFilter = (key) => {
    tabs.forEach((tab) => {
      tab.setAttribute('aria-pressed', String(tab.dataset.filter === key));
    });
    cards.forEach((card) => {
      const match = key === 'all' || card.dataset.category === key;
      card.classList.toggle('is-hidden', !match);
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => applyFilter(tab.dataset.filter || 'all'));
  });
}

/* 5. Case Study Modal Sheet */
function initCaseStudyModal() {
  const backdrop = $('#sheet-backdrop');
  const content = $('#sheet-content');
  const topTitle = $('#sheet-topbar-title');
  const counter = $('#sheet-counter');
  const closeBtn = $('#sheet-close');
  const prevBtn = $('#sheet-prev');
  const nextBtn = $('#sheet-next');
  const cards = $$('.project-card[data-project]');

  if (!backdrop || !content || !cards.length) return;

  let activeIndex = 0;

  const render = (index) => {
    activeIndex = (index + PROJECTS.length) % PROJECTS.length;
    const project = PROJECTS[activeIndex];
    if (topTitle) topTitle.textContent = project.category;
    if (counter) counter.textContent = `0${activeIndex + 1} / 0${PROJECTS.length}`;

    content.innerHTML = `
      <div>
        <h2 id="sheet-title" class="sheet-title">${project.name}<span class="accent-dot">.</span></h2>
        <span class="accent-bar" aria-hidden="true"></span>
        <p class="sheet-tagline">${project.tagline}</p>
      </div>
      <div class="sheet-media">
        <img src="${project.image}" alt="${project.imageAlt}" width="1376" height="768">
      </div>
      <div>
        <h3 class="sheet-block-title">The Challenge</h3>
        <p class="sheet-prose">${project.problem}</p>
      </div>
      <div>
        <h3 class="sheet-block-title">The Solution</h3>
        <p class="sheet-prose">${project.solution}</p>
      </div>
      <div>
        <h3 class="sheet-block-title">Business Impact</h3>
        <p class="sheet-prose">${project.impact}</p>
      </div>
      <div>
        <h3 class="sheet-block-title">Technology Stack</h3>
        <div class="project-stack-list">
          ${project.stack.map((tech) => `<span class="stack-pill">${tech}</span>`).join('')}
        </div>
      </div>
      <div style="padding-top: 8px;">
        <a href="https://rehmanalitech.com/contact.html" class="btn btn-accent">Request Similar System</a>
      </div>
    `;
    content.scrollTop = 0;
  };

  const open = (projectId) => {
    const idx = PROJECTS.findIndex((p) => p.id === projectId);
    render(idx >= 0 ? idx : 0);
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    closeBtn?.focus();
  };

  const close = () => {
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  };

  cards.forEach((card) => {
    card.addEventListener('click', () => open(card.dataset.project));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open(card.dataset.project);
      }
    });
  });

  closeBtn?.addEventListener('click', close);
  prevBtn?.addEventListener('click', () => render(activeIndex - 1));
  nextBtn?.addEventListener('click', () => render(activeIndex + 1));

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });

  document.addEventListener('keydown', (e) => {
    if (!backdrop.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') render(activeIndex - 1);
    if (e.key === 'ArrowRight') render(activeIndex + 1);
  });

  // Support deep link hashes (#client-portal, #ops-dashboard, etc.)
  const hashId = window.location.hash.replace('#', '');
  if (hashId && PROJECTS.some((p) => p.id === hashId)) {
    open(hashId);
  }
}

/* 6. FAQ Accordion (Services & Process Pages) */
function initFaqAccordion() {
  const items = $$('.faq-item');
  if (!items.length) return;

  items.forEach((item) => {
    const btn = $('.faq-trigger', item);
    if (!btn) return;
    btn.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      items.forEach((other) => {
        other.classList.remove('is-open');
        $('.faq-trigger', other)?.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* 7. Static-Hosting-Safe Contact Form & Copy Email Utility */
function initContactForm() {
  const copyBtn = $('#copy-email-btn');
  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast('Email copied to clipboard');
    } catch {
      showToast(PROFILE.email);
    }
  });

  const form = $('#contact-form');
  if (!form) return;

  // Pre-select service dropdown if passed via ?service=... from Services REQUEST DEMO buttons
  const serviceSelect = $('#contact-service');
  const params = new URLSearchParams(window.location.search);
  const preset = params.get('service');
  if (preset && serviceSelect) {
    const match = Array.from(serviceSelect.options).find(
      (opt) => opt.value.toLowerCase().includes(preset.toLowerCase())
    );
    if (match) serviceSelect.value = match.value;
  }

  const feedback = $('#form-feedback');
  const submitBtn = $('button[type="submit"]', form);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = $('#contact-name')?.value.trim() || '';
    const contact = $('#contact-email')?.value.trim() || '';
    const service = serviceSelect?.value || 'Custom Software Inquiry';
    const message = $('#contact-message')?.value.trim() || '';

    if (!name || !contact || !message) {
      if (feedback) {
        feedback.textContent = 'Please complete your name, email or phone, and project details.';
        feedback.className = 'form-feedback is-error';
      }
      return;
    }

    const web3Key = (CONTACT_CONFIG.web3formsAccessKey || '').trim();
    if (web3Key) {
      if (submitBtn) submitBtn.disabled = true;
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3Key,
            subject: `[Rehman Ali Tech] ${service} — ${name}`,
            from_name: name,
            replyto: contact,
            message: `Service: ${service}\nContact: ${contact}\n\n${message}`
          })
        });
        const data = await res.json();
        if (data.success) {
          if (feedback) {
            feedback.textContent = 'Inquiry received. We will reply shortly.';
            feedback.className = 'form-feedback is-success';
          }
          form.reset();
          showToast('Inquiry sent successfully');
          return;
        }
      } catch {
        // Fall through to WhatsApp/email handoff so inquiry is never lost
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    }

    const bodyText = `Hello Rehman Ali Tech,\n\nName: ${name}\nContact: ${contact}\nService Needed: ${service}\n\nProject Details:\n${message}`;
    const waUrl = `${PROFILE.whatsapp}?text=${encodeURIComponent(bodyText)}`;
    const mailUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(`[Project Inquiry] ${service} — ${name}`)}&body=${encodeURIComponent(bodyText)}`;

    window.open(waUrl, '_blank', 'noopener,noreferrer');

    if (feedback) {
      feedback.innerHTML = `Opening WhatsApp with your inquiry pre-filled. Prefer email? <a href="${mailUrl}" style="color: var(--accent); text-decoration: underline;">Send via Email</a>.`;
      feedback.className = 'form-feedback is-success';
    }
    showToast('Pre-filled WhatsApp inquiry ready');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileDrawer();
  initScrollReveals();
  initWorkFilter();
  initCaseStudyModal();
  initFaqAccordion();
  initContactForm();
});
