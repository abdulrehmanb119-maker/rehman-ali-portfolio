/* ==========================================================================
   Interactive Behavior & Apple-Inspired Motion Choreography
   Zero external dependencies, GPU-composited transitions, full keyboard UX.
   ========================================================================== */

import { PROFILE, INSPECTOR_FILES, PROJECTS, CRAFT_LAYERS } from './data.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

let lastFocusedElement = null;
let toastTimer = null;

/* --------------------------------------------------------------------------
   1. Toast Feedback
   -------------------------------------------------------------------------- */
function showToast(message) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2400);
}

async function copyText(text, successMessage) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(successMessage);
  } catch {
    showToast('Copy unavailable in this browser context');
  }
}

/* --------------------------------------------------------------------------
   2. Adaptive Frosted Header, Scroll Progress Hairline & Nav Spy
   -------------------------------------------------------------------------- */
function initScrollChrome() {
  const header = $('#site-header');
  const progress = $('#scroll-progress');
  const surfaceBands = $$('[data-surface-band]');
  const navLinks = $$('.nav-link[href^="#"]');
  const spySections = navLinks
    .map((link) => $(link.getAttribute('href')))
    .filter(Boolean);

  let ticking = false;

  const update = () => {
    ticking = false;
    const scrollY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;

    if (progress) {
      progress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    // Detect which surface band sits immediately beneath the fixed 56px nav bar
    const probeY = 60;
    let activeSurface = 'dark';
    if (maxScroll > 0 && maxScroll - scrollY <= 48 && surfaceBands.length) {
      activeSurface = surfaceBands[surfaceBands.length - 1].dataset.surfaceBand || 'dark';
    } else {
      for (const band of surfaceBands) {
        const rect = band.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          activeSurface = band.dataset.surfaceBand || 'dark';
          break;
        }
      }
    }
    if (header && header.dataset.surface !== activeSurface) {
      header.dataset.surface = activeSurface;
    }

    // Update active navigation link
    let currentId = '';
    const offset = 120;
    for (const sec of spySections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= offset && rect.bottom > offset) {
        currentId = `#${sec.id}`;
        break;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === currentId);
    });
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
}

/* --------------------------------------------------------------------------
   3. Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileDrawer() {
  const btn = $('#mobile-menu-btn');
  const drawer = $('#mobile-drawer');
  if (!btn || !drawer) return;

  const setOpen = (open) => {
    drawer.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
  };

  btn.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('is-open');
    setOpen(!isOpen);
  });

  $$('a', drawer).forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) setOpen(false);
  });
}

/* --------------------------------------------------------------------------
   4. Scroll-Triggered Editorial Reveals
   -------------------------------------------------------------------------- */
function initRevealObserver() {
  const targets = $$('[data-reveal]');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   5. Hero Live System Inspector Window
   -------------------------------------------------------------------------- */
function initHeroInspector() {
  const tabs = $$('.inspector-tab');
  const codeEl = $('#inspector-code');
  const envEl = $('#inspector-env');
  const gridEl = $('#inspector-metrics');
  const copyBtn = $('#inspector-copy');

  if (!tabs.length || !codeEl || !gridEl) return;

  let currentKey = 'edge-router.ts';

  const renderFile = (key, animate = true) => {
    const file = INSPECTOR_FILES[key];
    if (!file) return;
    currentKey = key;

    tabs.forEach((t) => {
      t.setAttribute('aria-selected', String(t.dataset.file === key));
    });

    const applyContent = () => {
      codeEl.innerHTML = file.codeHtml;
      if (envEl) envEl.textContent = file.env;
      gridEl.innerHTML = file.metrics
        .map(
          (m) => `
          <div class="telemetry-stat">
            <span class="telemetry-label">${m.label}</span>
            <span class="telemetry-value tabular">${m.value}</span>
            <span class="telemetry-delta tabular">${m.delta}</span>
          </div>`
        )
        .join('');
    };

    if (!animate) {
      applyContent();
      return;
    }

    codeEl.classList.add('is-swapping');
    setTimeout(() => {
      applyContent();
      codeEl.classList.remove('is-swapping');
    }, 110);
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      if (tab.dataset.file !== currentKey) {
        renderFile(tab.dataset.file, true);
      }
    });
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const file = INSPECTOR_FILES[currentKey];
      if (file) {
        copyText(file.rawCode, `Copied ${currentKey}`);
      }
    });
  }

  renderFile(currentKey, false);
}

/* --------------------------------------------------------------------------
   6. Reusable Tactile Segmented Control Positioning
   -------------------------------------------------------------------------- */
function positionSegmentedThumb(container, activeBtn) {
  const thumb = $('.segmented-thumb', container);
  if (!thumb || !activeBtn) return;
  const left = activeBtn.offsetLeft - 4;
  const width = activeBtn.offsetWidth;
  thumb.style.width = `${width}px`;
  thumb.style.transform = `translate3d(${left}px, 0, 0)`;
}

/* --------------------------------------------------------------------------
   7. Selected Work Filter & Asymmetric Bento Cards
   -------------------------------------------------------------------------- */
function initWorkFilter() {
  const control = $('#work-filter');
  const cards = $$('.project-card');
  if (!control || !cards.length) return;

  const buttons = $$('.segmented-btn', control);

  const applyFilter = (filterKey, btn) => {
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    positionSegmentedThumb(control, btn);

    cards.forEach((card) => {
      const match = filterKey === 'all' || card.dataset.category === filterKey;
      card.classList.toggle('is-hidden', !match);
    });
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.filter, btn);
    });
  });

  const initial = buttons[0];
  if (initial) {
    requestAnimationFrame(() => positionSegmentedThumb(control, initial));
    window.addEventListener('resize', () => {
      const active = buttons.find((b) => b.getAttribute('aria-pressed') === 'true') || initial;
      positionSegmentedThumb(control, active);
    });
  }
}

/* --------------------------------------------------------------------------
   8. Engineering Architecture & Craft Interactive Explorer
   -------------------------------------------------------------------------- */
function initCraftExplorer() {
  const control = $('#craft-switcher');
  const stageBody = $('#craft-stage-body');
  const titleEl = $('#craft-title');
  const descEl = $('#craft-desc');
  const specsEl = $('#craft-specs');
  const chartTitleEl = $('#craft-chart-title');
  const chartUnitEl = $('#craft-chart-unit');
  const barsEl = $('#craft-bars');
  const filenameEl = $('#craft-filename');
  const runtimeEl = $('#craft-runtime');
  const codeEl = $('#craft-code');

  if (!control || !stageBody || !titleEl) return;

  const buttons = $$('.segmented-btn', control);
  let activeLayer = 'frontend';

  const renderLayer = (key, btn, animate = true) => {
    const data = CRAFT_LAYERS[key];
    if (!data) return;
    activeLayer = key;

    buttons.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    positionSegmentedThumb(control, btn);

    const commit = () => {
      titleEl.textContent = data.title;
      descEl.textContent = data.description;
      specsEl.innerHTML = data.specs
        .map(
          (s) => `
          <li class="craft-spec-item">
            <span class="craft-spec-key">${s.key}</span>
            <span class="craft-spec-val tabular">${s.value}</span>
          </li>`
        )
        .join('');

      chartTitleEl.textContent = data.chartTitle;
      chartUnitEl.textContent = data.chartUnit;
      barsEl.innerHTML = data.bars
        .map(
          (b) => `
          <div class="chart-row ${b.primary ? 'is-primary' : ''}">
            <span class="chart-label">${b.label}</span>
            <div class="chart-track">
              <div class="chart-fill" style="transform: scaleX(${(b.pct / 100).toFixed(2)})"></div>
            </div>
            <span class="chart-num tabular">${b.value}</span>
          </div>`
        )
        .join('');

      filenameEl.textContent = data.filename;
      runtimeEl.textContent = data.runtime;
      codeEl.innerHTML = data.codeHtml;
    };

    if (!animate) {
      commit();
      return;
    }

    stageBody.classList.add('is-switching');
    codeEl.classList.add('is-swapping');
    setTimeout(() => {
      commit();
      stageBody.classList.remove('is-switching');
      codeEl.classList.remove('is-swapping');
    }, 140);
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.layer !== activeLayer) {
        renderLayer(btn.dataset.layer, btn, true);
      }
    });
  });

  const initial = buttons[0];
  if (initial) {
    renderLayer(activeLayer, initial, false);
    requestAnimationFrame(() => positionSegmentedThumb(control, initial));
    window.addEventListener('resize', () => {
      const active = buttons.find((b) => b.getAttribute('aria-selected') === 'true') || initial;
      positionSegmentedThumb(control, active);
    });
  }
}

/* --------------------------------------------------------------------------
   9. Apple Case-Study Sheet Modal
   -------------------------------------------------------------------------- */
function openCaseStudy(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  const backdrop = $('#sheet-backdrop');
  const content = $('#sheet-content');
  const kicker = $('#sheet-kicker');
  if (!project || !backdrop || !content) return;

  lastFocusedElement = document.activeElement;
  if (kicker) kicker.textContent = `${project.category} · ${project.year}`;

  const archHtml = project.architecture
    .map(
      (node, idx) => `
      <div class="arch-node">
        <div class="arch-node-name">${node.name}</div>
        <div class="arch-node-sub">${node.sub}</div>
      </div>
      ${
        idx < project.architecture.length - 1
          ? `<svg class="icon arch-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>`
          : ''
      }`
    )
    .join('');

  content.innerHTML = `
    <div>
      <h2 id="sheet-title" class="sheet-title">${project.name}</h2>
      <p class="sheet-subtitle">${project.tagline}</p>
    </div>

    <div class="sheet-metrics">
      ${project.metrics
        .map(
          (m) => `
        <div class="project-metric">
          <span class="project-metric-val tabular">${m.value}</span>
          <span class="project-metric-label">${m.label}</span>
        </div>`
        )
        .join('')}
    </div>

    <div>
      <h3 class="sheet-section-title">System architecture</h3>
      <div class="arch-diagram">${archHtml}</div>
    </div>

    <div>
      <h3 class="sheet-section-title">Problem context</h3>
      <p class="sheet-prose">${project.challenge}</p>
    </div>

    <div>
      <h3 class="sheet-section-title">Engineering approach</h3>
      <p class="sheet-prose">${project.solution}</p>
    </div>

    <div>
      <h3 class="sheet-section-title">Stack</h3>
      <div class="sheet-stack">
        ${project.stack.map((tech) => `<span class="stack-tag">${tech}</span>`).join('')}
      </div>
    </div>
  `;

  backdrop.classList.add('is-open');
  backdrop.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  $('#sheet-close')?.focus();
}

function closeCaseStudy() {
  const backdrop = $('#sheet-backdrop');
  if (!backdrop || !backdrop.classList.contains('is-open')) return;
  backdrop.classList.remove('is-open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  lastFocusedElement?.focus();
}

function initCaseStudyModal() {
  const backdrop = $('#sheet-backdrop');
  const closeBtn = $('#sheet-close');

  $$('.project-card[data-project]').forEach((card) => {
    const id = card.dataset.project;
    card.addEventListener('click', () => openCaseStudy(id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCaseStudy(id);
      }
    });
  });

  closeBtn?.addEventListener('click', closeCaseStudy);
  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) closeCaseStudy();
  });
}

/* --------------------------------------------------------------------------
   10. Command Palette (⌘K Spotlight Signature)
   -------------------------------------------------------------------------- */
function initCommandPalette() {
  const backdrop = $('#cmd-backdrop');
  const input = $('#cmd-input');
  const list = $('#cmd-list');
  const trigger = $('#cmd-trigger');
  if (!backdrop || !input || !list) return;

  const actions = [
    { id: 'nav-work', label: 'Go to Selected work', meta: 'Section', run: () => jumpTo('#work') },
    { id: 'nav-craft', label: 'Go to Architecture & craft', meta: 'Section', run: () => jumpTo('#craft') },
    { id: 'nav-exp', label: 'Go to Experience', meta: 'Section', run: () => jumpTo('#experience') },
    { id: 'nav-contact', label: 'Go to Contact', meta: 'Section', run: () => jumpTo('#contact') },
    ...PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: `Inspect ${p.name}`,
      meta: p.category,
      run: () => openCaseStudy(p.id)
    })),
    {
      id: 'act-email',
      label: `Copy email (${PROFILE.email})`,
      meta: 'Clipboard',
      run: () => copyText(PROFILE.email, 'Email address copied')
    },
    {
      id: 'act-phone',
      label: `Copy mobile (${PROFILE.phone})`,
      meta: 'Clipboard',
      run: () => copyText(PROFILE.phone, 'Mobile number copied')
    },
    {
      id: 'act-whatsapp',
      label: 'Message on WhatsApp',
      meta: 'External',
      run: () => window.open(PROFILE.whatsapp, '_blank', 'noopener,noreferrer')
    },
    {
      id: 'act-github',
      label: 'Open GitHub profile',
      meta: 'External',
      run: () => window.open(PROFILE.github, '_blank', 'noopener,noreferrer')
    },
    {
      id: 'act-motion',
      label: 'Toggle reduced motion',
      meta: 'Accessibility',
      run: () => {
        const reduced = document.body.classList.toggle('reduce-motion');
        showToast(reduced ? 'Reduced motion enabled' : 'Standard motion restored');
      }
    }
  ];

  let filtered = [...actions];
  let selectedIdx = 0;

  function jumpTo(hash) {
    const el = $(hash);
    if (el) el.scrollIntoView({ behavior: document.body.classList.contains('reduce-motion') ? 'auto' : 'smooth' });
  }

  function render() {
    if (!filtered.length) {
      list.innerHTML = `<li class="cmd-empty">No matching commands</li>`;
      return;
    }
    list.innerHTML = filtered
      .map(
        (item, idx) => `
        <li class="cmd-item" role="option" data-idx="${idx}" aria-selected="${idx === selectedIdx}">
          <span class="cmd-item-left">
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
            <span>${item.label}</span>
          </span>
          <span class="cmd-item-meta">${item.meta}</span>
        </li>`
      )
      .join('');
  }

  function open() {
    lastFocusedElement = document.activeElement;
    input.value = '';
    filtered = [...actions];
    selectedIdx = 0;
    render();
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    requestAnimationFrame(() => input.focus());
  }

  function close() {
    if (!backdrop.classList.contains('is-open')) return;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    lastFocusedElement?.focus();
  }

  function execute(index) {
    const item = filtered[index];
    if (!item) return;
    close();
    setTimeout(() => item.run(), 40);
  }

  trigger?.addEventListener('click', open);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    filtered = actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.meta.toLowerCase().includes(q)
    );
    selectedIdx = 0;
    render();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedIdx = filtered.length ? (selectedIdx + 1) % filtered.length : 0;
      render();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIdx = filtered.length ? (selectedIdx - 1 + filtered.length) % filtered.length : 0;
      render();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      execute(selectedIdx);
    }
  });

  list.addEventListener('click', (e) => {
    const item = e.target.closest('.cmd-item');
    if (item) execute(Number(item.dataset.idx));
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (backdrop.classList.contains('is-open')) {
        close();
      } else {
        closeCaseStudy();
        open();
      }
    } else if (e.key === 'Escape') {
      close();
      closeCaseStudy();
    }
  });
}

/* --------------------------------------------------------------------------
   11. Contact Interactions (Copy Email & Inquiry Form)
   -------------------------------------------------------------------------- */
function initContact() {
  const emailBtn = $('#copy-email-btn');
  const phoneBtn = $('#copy-phone-btn');
  const form = $('#contact-form');
  const feedback = $('#form-feedback');

  emailBtn?.addEventListener('click', () => {
    copyText(PROFILE.email, 'Email address copied');
  });

  phoneBtn?.addEventListener('click', () => {
    copyText(PROFILE.phone, 'Mobile number copied');
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#contact-name')?.value.trim();
    const email = $('#contact-email')?.value.trim();
    const message = $('#contact-message')?.value.trim();

    if (!name || !email || !message) {
      feedback.textContent = 'Please complete your name, email, and project note';
      feedback.classList.add('is-error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      feedback.textContent = 'Please enter a valid email address';
      feedback.classList.add('is-error');
      return;
    }

    feedback.classList.remove('is-error');
    feedback.textContent = `Message prepared for ${PROFILE.name}. Direct email: ${PROFILE.email}`;
    showToast('Inquiry noted');
    form.reset();
  });
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initScrollChrome();
  initMobileDrawer();
  initRevealObserver();
  initHeroInspector();
  initWorkFilter();
  initCraftExplorer();
  initCaseStudyModal();
  initCommandPalette();
  initContact();
});
