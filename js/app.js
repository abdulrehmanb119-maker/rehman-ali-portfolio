/* ==========================================================================
   Apple Keynote Interactive Motion & UI Choreography
   Scroll-driven hero stage, scroll-illuminated manifesto, highlights carousel,
   animated counters, visual blueprint inspector, case study sheet & ⌘K menu.
   ========================================================================== */

import { PROFILE, PROJECTS, CRAFT_LAYERS } from './data.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

let lastFocusedElement = null;
let toastTimer = null;

function isMotionReduced() {
  return (
    document.body.classList.contains('reduce-motion') ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/* --------------------------------------------------------------------------
   1. Toast & Clipboard Helpers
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
   2. Adaptive Frosted Header, Reading Progress, Keynote Hero & Manifesto Scroll
   -------------------------------------------------------------------------- */
function initScrollChoreography() {
  const header = $('#site-header');
  const progress = $('#scroll-progress');
  const surfaceBands = $$('[data-surface-band]');
  const navLinks = $$('.nav-link[href^="#"]');
  const spySections = navLinks
    .map((link) => $(link.getAttribute('href')))
    .filter(Boolean);

  // Hero scroll-linked elements
  const heroSection = $('#hero');
  const heroCopy = $('#hero-copy');
  const heroStage = $('#hero-stage');

  // Manifesto scroll-illuminated words
  const manifestoEl = $('#manifesto-text');
  let manifestoWords = [];
  if (manifestoEl) {
    const raw = manifestoEl.textContent.trim();
    manifestoEl.innerHTML = raw
      .split(/\s+/)
      .map((word) => `<span class="manifesto-word">${word}</span>`)
      .join(' ');
    manifestoWords = $$('.manifesto-word', manifestoEl);
  }

  let ticking = false;

  const update = () => {
    ticking = false;
    const scrollY = window.scrollY;
    const vh = window.innerHeight;
    const maxScroll = document.documentElement.scrollHeight - vh;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;

    if (progress) {
      progress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    // Adaptive dark/light surface detection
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

    // Active nav link spy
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

    const reduced = isMotionReduced();

    // Keynote Hero subtle scroll-driven scale & lift (GPU transform only)
    if (!reduced && heroSection && heroCopy && heroStage) {
      const heroHeight = heroSection.offsetHeight || vh;
      const heroProgress = Math.min(1, Math.max(0, scrollY / (heroHeight * 0.85)));
      const copyY = -(heroProgress * 28);
      const copyOpacity = 1 - heroProgress * 0.72;
      const stageScale = 0.96 + heroProgress * 0.08;
      const stageY = -(heroProgress * 14);
      heroCopy.style.transform = `translate3d(0, ${copyY.toFixed(1)}px, 0)`;
      heroCopy.style.opacity = copyOpacity.toFixed(3);
      heroStage.style.transform = `translate3d(0, ${stageY.toFixed(1)}px, 0) scale(${stageScale.toFixed(4)})`;
    } else if (heroCopy && heroStage) {
      heroCopy.style.transform = '';
      heroCopy.style.opacity = '';
      heroStage.style.transform = '';
    }

    // Apple Keynote Word-by-Word Scroll Illumination
    if (manifestoEl && manifestoWords.length) {
      if (reduced) {
        manifestoWords.forEach((w) => w.classList.add('is-lit'));
      } else {
        const rect = manifestoEl.getBoundingClientRect();
        const startY = vh * 0.86;
        const endY = vh * 0.24;
        const p = Math.min(1, Math.max(0, (startY - rect.top) / (startY - endY + rect.height * 0.35)));
        const litCount = Math.round(p * manifestoWords.length);
        for (let i = 0; i < manifestoWords.length; i++) {
          manifestoWords[i].classList.toggle('is-lit', i < litCount);
        }
      }
    }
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
   3. Animated Impact Counters (Tabular Numerals Count-Up on Reveal)
   -------------------------------------------------------------------------- */
function initImpactCounters() {
  const counters = $$('[data-count-to]');
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.countTo);
    const decimals = Number(el.dataset.decimals || 0);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';

    if (isMotionReduced() || Number.isNaN(target)) {
      el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
      return;
    }

    const duration = 900;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Apple ease-out quintic deceleration
      const eased = 1 - Math.pow(1 - t, 3.6);
      const val = target * eased;
      el.textContent = `${prefix}${val.toFixed(decimals)}${suffix}`;
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
      }
    };

    requestAnimationFrame(step);
  };

  if (!('IntersectionObserver' in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   4. Apple "Get the Highlights" Horizontal Showcase Carousel
   -------------------------------------------------------------------------- */
function initHighlightsCarousel() {
  const track = $('#highlights-track');
  const slides = $$('.highlight-slide', track || document);
  const dots = $$('.carousel-dot');
  const prevBtn = $('#carousel-prev');
  const nextBtn = $('#carousel-next');

  if (!track || !slides.length) return;

  let activeIdx = 0;

  const updateControls = (idx) => {
    activeIdx = Math.max(0, Math.min(slides.length - 1, idx));
    dots.forEach((dot, i) => {
      dot.setAttribute('aria-selected', String(i === activeIdx));
    });
    if (prevBtn) prevBtn.disabled = activeIdx === 0;
    if (nextBtn) nextBtn.disabled = activeIdx === slides.length - 1;
  };

  const scrollToSlide = (idx) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, idx));
    const slide = slides[clamped];
    if (!slide) return;
    const targetLeft = slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: isMotionReduced() ? 'auto' : 'smooth'
    });
    updateControls(clamped);
  };

  prevBtn?.addEventListener('click', () => scrollToSlide(activeIdx - 1));
  nextBtn?.addEventListener('click', () => scrollToSlide(activeIdx + 1));

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => scrollToSlide(idx));
  });

  // Sync active pill on manual horizontal scroll
  let scrollDebounce = null;
  track.addEventListener(
    'scroll',
    () => {
      clearTimeout(scrollDebounce);
      scrollDebounce = setTimeout(() => {
        const center = track.scrollLeft + track.clientWidth / 2;
        let closest = 0;
        let minDist = Infinity;
        slides.forEach((s, idx) => {
          const sCenter = s.offsetLeft + s.offsetWidth / 2;
          const dist = Math.abs(center - sCenter);
          if (dist < minDist) {
            minDist = dist;
            closest = idx;
          }
        });
        updateControls(closest);
      }, 60);
    },
    { passive: true }
  );

  updateControls(0);
}

/* --------------------------------------------------------------------------
   5. Subtle Anodized Specular Light Sheen on Dark Surfaces
   -------------------------------------------------------------------------- */
function initSpecularSurfaces() {
  if (window.matchMedia('(hover: none)').matches) return;

  const surfaces = $$('.project-card--obsidian, .specular-surface');
  surfaces.forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty('--mx', `${x.toFixed(1)}%`);
      el.style.setProperty('--my', `${y.toFixed(1)}%`);
    });
  });
}

/* --------------------------------------------------------------------------
   6. Mobile Navigation Drawer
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
    setOpen(!drawer.classList.contains('is-open'));
  });

  $$('a', drawer).forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 820) setOpen(false);
  });
}

/* --------------------------------------------------------------------------
   7. Scroll-Triggered Editorial Reveals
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
   8. Reusable Tactile Segmented Control Positioning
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
   9. Selected Work Filter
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
   10. Interactive System Blueprint Explorer (Zero Raw Code!)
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
  const bpTitleEl = $('#blueprint-title');
  const bpMetaEl = $('#blueprint-meta');
  const bpFlowEl = $('#blueprint-flow');
  const bpDetailLabel = $('#blueprint-detail-label');
  const bpDetailText = $('#blueprint-detail-text');

  if (!control || !stageBody || !titleEl || !bpFlowEl) return;

  const buttons = $$('.segmented-btn', control);
  let activeLayer = 'frontend';
  let activeNodeIdx = 0;

  const selectBlueprintNode = (layerData, idx) => {
    activeNodeIdx = idx;
    const node = layerData.nodes[idx] || layerData.nodes[0];
    $$('.blueprint-node-btn', bpFlowEl).forEach((btn, i) => {
      btn.setAttribute('aria-pressed', String(i === idx));
    });
    if (bpDetailLabel && node) {
      bpDetailLabel.textContent = `Stage ${node.step} — ${node.title}`;
    }
    if (bpDetailText && node) {
      bpDetailText.textContent = node.detail;
    }
  };

  const renderLayer = (key, btn, animate = true) => {
    const data = CRAFT_LAYERS[key];
    if (!data) return;
    activeLayer = key;
    activeNodeIdx = 0;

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

      if (bpTitleEl) bpTitleEl.textContent = data.blueprintTitle;
      if (bpMetaEl) bpMetaEl.textContent = data.blueprintMeta;

      bpFlowEl.innerHTML = data.nodes
        .map(
          (node, idx) => `
          <div>
            <button type="button" class="blueprint-node-btn" data-node-idx="${idx}" aria-pressed="${idx === 0}">
              <span class="blueprint-node-left">
                <span class="blueprint-step tabular">${node.step}</span>
                <span>
                  <span class="blueprint-node-title">${node.title}</span>
                  <span class="blueprint-node-sub" style="display:block;">${node.sub}</span>
                </span>
              </span>
              <span class="blueprint-node-metric tabular">${node.metric}</span>
            </button>
            ${idx < data.nodes.length - 1 ? '<div class="blueprint-connector" aria-hidden="true"></div>' : ''}
          </div>`
        )
        .join('');

      $$('.blueprint-node-btn', bpFlowEl).forEach((nodeBtn) => {
        nodeBtn.addEventListener('click', () => {
          selectBlueprintNode(data, Number(nodeBtn.dataset.nodeIdx));
        });
      });

      selectBlueprintNode(data, 0);
    };

    if (!animate) {
      commit();
      return;
    }

    stageBody.classList.add('is-switching');
    bpFlowEl.classList.add('is-switching');
    setTimeout(() => {
      commit();
      stageBody.classList.remove('is-switching');
      bpFlowEl.classList.remove('is-switching');
    }, 150);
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
   11. Apple Case-Study Sheet Modal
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
      <h3 class="sheet-section-title">Technologies</h3>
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
   12. Command Palette (⌘K Spotlight Signature)
   -------------------------------------------------------------------------- */
function initCommandPalette() {
  const backdrop = $('#cmd-backdrop');
  const input = $('#cmd-input');
  const list = $('#cmd-list');
  const trigger = $('#cmd-trigger');
  if (!backdrop || !input || !list) return;

  const actions = [
    { id: 'nav-highlights', label: 'Go to Highlights', meta: 'Section', run: () => jumpTo('#highlights') },
    { id: 'nav-work', label: 'Go to Selected work', meta: 'Section', run: () => jumpTo('#work') },
    { id: 'nav-craft', label: 'Go to Capabilities', meta: 'Section', run: () => jumpTo('#craft') },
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
    if (el) el.scrollIntoView({ behavior: isMotionReduced() ? 'auto' : 'smooth' });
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
   13. Contact Interactions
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
  initScrollChoreography();
  initImpactCounters();
  initHighlightsCarousel();
  initSpecularSurfaces();
  initMobileDrawer();
  initRevealObserver();
  initWorkFilter();
  initCraftExplorer();
  initCaseStudyModal();
  initCommandPalette();
  initContact();
});
