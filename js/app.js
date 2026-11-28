/* ==========================================================================
   Apple Keynote Interactive Motion & UI Choreography
   Scroll-driven hero stage, scroll-illuminated manifesto, highlights carousel,
   animated counters, visual blueprint inspector, case study sheet & ⌘K menu.
   ========================================================================== */

import { PROFILE, CONTACT_CONFIG, PROJECTS, CRAFT_LAYERS } from './data.js?v=5';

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

    // Active nav link spy (only for in-page hash nav links; multi-page routes use aria-current="page")
    const hasHashNav = navLinks.some((link) => (link.getAttribute('href') || '').startsWith('#'));
    if (hasHashNav) {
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
    } else {
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('aria-current') === 'page');
      });
    }

    const reduced = isMotionReduced();
    document.documentElement.classList.toggle('scroll-3d-ready', !reduced);

    // Keynote Hero 3D scroll-driven perspective pitch & depth recede (GPU transform only)
    if (!reduced && heroSection && heroCopy && heroStage) {
      const heroHeight = heroSection.offsetHeight || vh;
      const heroProgress = Math.min(1, Math.max(0, scrollY / (heroHeight * 0.85)));
      const copyY = -(heroProgress * 36);
      const copyScale = 1 - heroProgress * 0.045;
      const copyRotateX = -(heroProgress * 6);
      const copyOpacity = 1 - heroProgress * 0.78;
      const stageScale = 0.94 + heroProgress * 0.12;
      const stageY = -(heroProgress * 22);
      const stageRotateX = 14 - heroProgress * 26;
      heroCopy.style.transform = `perspective(1400px) translate3d(0, ${copyY.toFixed(1)}px, 0) rotateX(${copyRotateX.toFixed(2)}deg) scale(${copyScale.toFixed(4)})`;
      heroCopy.style.opacity = copyOpacity.toFixed(3);
      heroStage.style.transform = `perspective(1400px) translate3d(0, ${stageY.toFixed(1)}px, 0) rotateX(${stageRotateX.toFixed(2)}deg) scale(${stageScale.toFixed(4)})`;
    } else if (heroCopy && heroStage) {
      heroCopy.style.transform = '';
      heroCopy.style.opacity = '';
      heroStage.style.transform = '';
    }

    // Subpage Hero 3D spatial recede on scroll (Work, Services, Process, Contact)
    const pageHeroInner = $('.page-hero-inner');
    if (!reduced && pageHeroInner) {
      const subP = Math.min(1, Math.max(0, scrollY / 380));
      const subY = -(subP * 24);
      const subRx = -(subP * 7);
      const subSc = 1 - subP * 0.03;
      const subOp = 1 - subP * 0.45;
      pageHeroInner.style.transform = `perspective(1200px) translate3d(0, ${subY.toFixed(1)}px, 0) rotateX(${subRx.toFixed(2)}deg) scale(${subSc.toFixed(4)})`;
      pageHeroInner.style.opacity = subOp.toFixed(3);
    } else if (pageHeroInner) {
      pageHeroInner.style.transform = '';
      pageHeroInner.style.opacity = '';
    }

    // Apple Keynote Word-by-Word Scroll Illumination + Multi-Axis 3D Prism Choreography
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
        const prismRig = $('#prism-rig');
        if (prismRig && !prismRig.dataset.dragging) {
          const rotY = (p - 0.5) * 96;
          const rotX = (0.5 - p) * 34;
          const rotZ = (p - 0.5) * 14;
          const scale = 0.94 + Math.sin(p * Math.PI) * 0.1;
          prismRig.style.transform = `rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg) rotateZ(${rotZ.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        }
      }
    }

    // Continuous 3D Scroll Depth on Project Cards, Capability Cards & Media Parallax
    const depthCards = $$('.project-card, .capability-card');
    if (depthCards.length) {
      const mobileScale = window.innerWidth < 768 ? 0.65 : 1;
      depthCards.forEach((card) => {
        if (reduced) {
          card.style.removeProperty('--s-rx');
          card.style.removeProperty('--s-ty');
          card.style.removeProperty('--s-sc');
          return;
        }
        const rect = card.getBoundingClientRect();
        if (rect.bottom < -180 || rect.top > vh + 180) return;
        const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.52) / (vh * 0.72);
        const clamped = Math.max(-1, Math.min(1, centerOffset));
        // Pitch up smoothly as card rises from bottom, sit flat near center, gentle tilt leaving top
        const rx = clamped > 0 ? clamped * 13 * mobileScale : clamped * 5 * mobileScale;
        const ty = clamped > 0 ? clamped * 22 * mobileScale : 0;
        const sc = 1 - Math.abs(clamped) * 0.045 * mobileScale;
        card.style.setProperty('--s-rx', `${rx.toFixed(2)}deg`);
        card.style.setProperty('--s-ty', `${ty.toFixed(1)}px`);
        card.style.setProperty('--s-sc', sc.toFixed(4));

        const mediaImg = $('.project-media img', card);
        if (mediaImg) {
          const mediaTy = clamped * -14 * mobileScale;
          mediaImg.style.setProperty('--media-ty', `${mediaTy.toFixed(1)}px`);
        }
      });
    }

    // Continuous 3D Architectural Hinge Depth on Rows, Closing Band & Contact Form
    const hingeNodes = $$('.timeline-row, .deliverable-row, .principle-item, .home-service-item, .closing-band-inner, .contact-form');
    if (hingeNodes.length) {
      const mobileScale = window.innerWidth < 768 ? 0.65 : 1;
      hingeNodes.forEach((node) => {
        if (reduced) {
          node.style.removeProperty('--s-rx');
          node.style.removeProperty('--s-ty');
          node.style.removeProperty('--s-sc');
          return;
        }
        const rect = node.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 140) return;
        const enter = Math.max(0, Math.min(1, (rect.top - vh * 0.62) / (vh * 0.5)));
        const rx = enter * 14 * mobileScale;
        const ty = enter * 20 * mobileScale;
        const sc = 1 - enter * 0.035 * mobileScale;
        node.style.setProperty('--s-rx', `${rx.toFixed(2)}deg`);
        node.style.setProperty('--s-ty', `${ty.toFixed(1)}px`);
        node.style.setProperty('--s-sc', sc.toFixed(4));
      });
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
  const counterEl = $('#carousel-counter');

  if (!track || !slides.length) return;

  let activeIdx = 0;

  const updateControls = (idx) => {
    activeIdx = Math.max(0, Math.min(slides.length - 1, idx));
    dots.forEach((dot, i) => {
      dot.setAttribute('aria-selected', String(i === activeIdx));
    });
    if (prevBtn) prevBtn.disabled = activeIdx === 0;
    if (nextBtn) nextBtn.disabled = activeIdx === slides.length - 1;
    if (counterEl) {
      const curr = String(activeIdx + 1).padStart(2, '0');
      const total = String(slides.length).padStart(2, '0');
      counterEl.textContent = `${curr} / ${total}`;
    }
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

  const updateSlide3D = () => {
    if (isMotionReduced()) {
      slides.forEach((s) => {
        s.style.transform = '';
        s.style.opacity = '';
      });
      return;
    }
    const center = track.scrollLeft + track.clientWidth / 2;
    const span = Math.max(track.clientWidth * 0.65, 320);
    const mobileScale = window.innerWidth < 768 ? 0.55 : 1;
    slides.forEach((s) => {
      const sCenter = s.offsetLeft + s.offsetWidth / 2;
      const offset = Math.max(-1.25, Math.min(1.25, (sCenter - center) / span));
      const ry = -offset * 10 * mobileScale;
      const sc = 1 - Math.min(1, Math.abs(offset)) * 0.055 * mobileScale;
      const op = 1 - Math.min(1, Math.abs(offset)) * 0.24;
      s.style.transform = `perspective(1400px) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
      s.style.opacity = op.toFixed(3);
    });
  };

  let scrollDebounce = null;
  let slideRaf = false;
  track.addEventListener(
    'scroll',
    () => {
      if (!slideRaf) {
        slideRaf = true;
        requestAnimationFrame(() => {
          slideRaf = false;
          updateSlide3D();
        });
      }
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

  window.addEventListener('resize', updateSlide3D, { passive: true });
  updateControls(0);
  updateSlide3D();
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
   6. Full-Viewport Apple Mobile Navigation Sheet
   -------------------------------------------------------------------------- */
function initMobileDrawer() {
  const btn = $('#mobile-menu-btn');
  const drawer = $('#mobile-drawer');
  if (!btn || !drawer) return;

  const setOpen = (open) => {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    btn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('modal-open', open);
  };

  btn.addEventListener('click', () => {
    setOpen(!drawer.classList.contains('is-open'));
  });

  $$('a', drawer).forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
      btn.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 820 && drawer.classList.contains('is-open')) {
      setOpen(false);
    }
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
   9. Selected Work Filter with Smooth Entrance
   -------------------------------------------------------------------------- */
function initWorkFilter() {
  const control = $('#work-filter');
  const cards = $$('.project-card');
  if (!control || !cards.length) return;

  const buttons = $$('.segmented-btn', control);

  const applyFilter = (filterKey, btn) => {
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    positionSegmentedThumb(control, btn);

    let visibleCount = 0;
    cards.forEach((card) => {
      const match = filterKey === 'all' || card.dataset.category === filterKey;
      card.classList.remove('is-filtering');
      card.classList.toggle('is-hidden', !match);
      if (match && !isMotionReduced()) {
        card.style.animationDelay = `${visibleCount * 40}ms`;
        void card.offsetWidth;
        card.classList.add('is-filtering');
        visibleCount++;
      }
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
   10. Capabilities — Borderless Apple Editorial Switcher
   -------------------------------------------------------------------------- */
function initCraftExplorer() {
  const control = $('#craft-switcher');
  const stage = $('#craft-editorial');
  const headlineEl = $('#craft-headline');
  const summaryEl = $('#craft-summary');
  const calloutsEl = $('#craft-callouts');
  const pillarsEl = $('#craft-pillars');

  if (!control || !stage || !headlineEl || !pillarsEl) return;

  const buttons = $$('.segmented-btn', control);
  let activeLayer = 'frontend';

  const renderLayer = (key, btn, animate = true) => {
    const data = CRAFT_LAYERS[key];
    if (!data) return;
    activeLayer = key;

    buttons.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    positionSegmentedThumb(control, btn);

    const commit = () => {
      headlineEl.textContent = data.headline;
      summaryEl.textContent = data.summary;

      if (calloutsEl) {
        calloutsEl.innerHTML = data.callouts
          .map(
            (c) => `
            <div>
              <div class="craft-callout-figure">${c.figure}</div>
              <p class="craft-callout-caption">${c.caption}</p>
            </div>`
          )
          .join('');
      }

      pillarsEl.innerHTML = data.pillars
        .map(
          (p) => `
          <li class="craft-pillar">
            <h4 class="craft-pillar-title">${p.title}</h4>
            <p class="craft-pillar-body">${p.body}</p>
          </li>`
        )
        .join('');
    };

    if (!animate || isMotionReduced()) {
      commit();
      return;
    }

    stage.classList.add('is-switching');
    setTimeout(() => {
      commit();
      stage.classList.remove('is-switching');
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
   11. Apple Case-Study Sheet Modal with Previous / Next Navigation
   -------------------------------------------------------------------------- */
let activeProjectIdx = -1;

function openCaseStudy(projectId) {
  const idx = PROJECTS.findIndex((p) => p.id === projectId);
  const project = PROJECTS[idx];
  const backdrop = $('#sheet-backdrop');
  const dialog = $('.sheet-dialog', backdrop || document);
  const content = $('#sheet-content');
  const prevLabel = $('#sheet-prev-label');
  const nextLabel = $('#sheet-next-label');
  const counter = $('#sheet-counter');
  const topbarTitle = $('#sheet-topbar-title');
  if (!project || !backdrop || !content) return;

  if (!backdrop.classList.contains('is-open')) {
    lastFocusedElement = document.activeElement;
  }
  activeProjectIdx = idx;

  const prevProject = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];
  if (prevLabel) prevLabel.textContent = prevProject.name;
  if (nextLabel) nextLabel.textContent = nextProject.name;
  if (topbarTitle) topbarTitle.textContent = project.name;
  if (counter) {
    counter.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}`;
  }

  const stepsHtml = project.architecture
    .map(
      (node, i) => `
      <li class="sheet-step">
        <span class="sheet-step-index tabular">${String(i + 1).padStart(2, '0')}</span>
        <span class="sheet-step-name">${node.name}</span>
        <span class="sheet-step-sub">${node.sub}</span>
      </li>`
    )
    .join('');

  content.innerHTML = `
    <figure class="sheet-hero">
      <img src="${project.image}" alt="${project.imageAlt || project.name}" loading="eager" decoding="async">
    </figure>

    <div class="sheet-body">
      <header class="sheet-intro">
        <p class="sheet-kicker">${project.category} · ${project.year}</p>
        <h2 id="sheet-title" class="sheet-title">${project.name}</h2>
        <p class="sheet-subtitle">${project.tagline}</p>
      </header>

      <dl class="sheet-pillars" aria-label="Project highlights">
        ${project.metrics
          .map(
            (m) => `
          <div class="sheet-pillar">
            <dt class="sheet-pillar-val tabular">${m.value}</dt>
            <dd class="sheet-pillar-label">${m.label}</dd>
          </div>`
          )
          .join('')}
      </dl>

      <section class="sheet-editorial-row" aria-label="Workflow overview">
        <h3 class="sheet-section-title">Workflow overview</h3>
        <ol class="sheet-steps">${stepsHtml}</ol>
      </section>

      <section class="sheet-editorial-row">
        <h3 class="sheet-section-title">The Problem</h3>
        <p class="sheet-prose">${project.problem}</p>
      </section>

      <section class="sheet-editorial-row">
        <h3 class="sheet-section-title">What I Built</h3>
        <p class="sheet-prose">${project.built}</p>
      </section>

      <section class="sheet-editorial-row">
        <h3 class="sheet-section-title">Key Outcome</h3>
        <p class="sheet-prose">${project.outcome}</p>
      </section>

      <section class="sheet-editorial-row">
        <h3 class="sheet-section-title">Tools &amp; stack</h3>
        <div class="sheet-stack">
          ${project.stack.map((tech) => `<span class="stack-tag">${tech}</span>`).join('')}
        </div>
      </section>

      <div class="sheet-cta-band">
        <p class="sheet-cta-copy">Have a similar workflow in mind?</p>
        <button id="sheet-inquire-btn" class="btn btn-primary-dark sheet-cta-btn" type="button">
          <span>Start a conversation</span>
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
        </button>
      </div>
    </div>
  `;

  $('#sheet-inquire-btn', content)?.addEventListener('click', () => {
    closeCaseStudy();
    const contactEl = $('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: isMotionReduced() ? 'auto' : 'smooth', block: 'start' });
    } else {
      window.location.href = `./contact.html?project=${encodeURIComponent(project.name)}`;
    }
  });

  if (dialog) {
    dialog.scrollTop = 0;
    dialog.classList.remove('is-scrolled');
  }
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
  activeProjectIdx = -1;
  lastFocusedElement?.focus();
}

function initCaseStudyModal() {
  const backdrop = $('#sheet-backdrop');
  const dialog = $('.sheet-dialog', backdrop || document);
  const closeBtn = $('#sheet-close');
  const prevBtn = $('#sheet-prev');
  const nextBtn = $('#sheet-next');

  dialog?.addEventListener(
    'scroll',
    () => {
      dialog.classList.toggle('is-scrolled', dialog.scrollTop > 160);
    },
    { passive: true }
  );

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

  const stepProject = (delta) => {
    if (activeProjectIdx < 0) return;
    const nextIdx = (activeProjectIdx + delta + PROJECTS.length) % PROJECTS.length;
    openCaseStudy(PROJECTS[nextIdx].id);
  };

  prevBtn?.addEventListener('click', () => stepProject(-1));
  nextBtn?.addEventListener('click', () => stepProject(1));
  closeBtn?.addEventListener('click', closeCaseStudy);
  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) closeCaseStudy();
  });

  document.addEventListener('keydown', (e) => {
    if (!backdrop?.classList.contains('is-open')) return;
    if (e.key === 'Escape') {
      closeCaseStudy();
    } else if (e.key === 'ArrowLeft') {
      stepProject(-1);
    } else if (e.key === 'ArrowRight') {
      stepProject(1);
    }
  });
}

/* --------------------------------------------------------------------------
   12. Contact Interactions & Topic Selector
   -------------------------------------------------------------------------- */
function initContact() {
  const form = $('#contact-form');
  const feedback = $('#form-feedback');
  const topicPills = $$('.topic-pill');
  const topicInput = $('#contact-topic');
  const copyEmailBtn = $('#copy-email-btn');

  // Pre-fill note if arriving from a Case Study CTA (?project=...)
  const params = new URLSearchParams(window.location.search);
  const refProject = params.get('project');
  const messageEl = $('#contact-message');
  if (refProject && messageEl && !messageEl.value.trim()) {
    messageEl.value = `Interested in a workflow similar to ${refProject}.`;
  }

  topicPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      topicPills.forEach((p) => p.setAttribute('aria-pressed', String(p === pill)));
      if (topicInput) topicInput.value = pill.dataset.topic || '';
    });
  });

  copyEmailBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast('Email copied');
    } catch {
      showToast(PROFILE.email);
    }
  });

  const renderHandoffConfirmation = (whatsappUrl, mailtoUrl, prefixText) => {
    feedback.classList.remove('is-error');
    feedback.textContent = `${prefixText} `;

    const waLink = document.createElement('a');
    waLink.href = whatsappUrl;
    waLink.target = '_blank';
    waLink.rel = 'noopener noreferrer';
    waLink.textContent = 'Open WhatsApp';
    waLink.style.textDecoration = 'underline';
    waLink.style.color = 'var(--dark-text-primary)';

    const sep = document.createTextNode(' · ');

    const mailLink = document.createElement('a');
    mailLink.href = mailtoUrl;
    mailLink.textContent = 'Send via Email';
    mailLink.style.textDecoration = 'underline';
    mailLink.style.color = 'var(--dark-text-primary)';

    feedback.append(waLink, sep, mailLink);
  };

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = $('#contact-name')?.value.trim();
    const email = $('#contact-email')?.value.trim();
    const message = $('#contact-message')?.value.trim();
    const topic = topicInput?.value.trim() || 'Project Inquiry';
    const submitBtn = $('button[type="submit"]', form);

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

    const summaryLines = [
      `Hi ${PROFILE.name},`,
      '',
      `Project Type: ${topic}`,
      `Name: ${name}`,
      `Email: ${email}`,
      '',
      `Project Details:`,
      message
    ].join('\n');

    const whatsappUrl = `${PROFILE.whatsapp}?text=${encodeURIComponent(summaryLines)}`;
    const mailSubject = `New ${topic} Inquiry — ${name}`;
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(summaryLines)}`;

    const accessKey = CONTACT_CONFIG?.web3formsAccessKey?.trim();
    if (accessKey) {
      feedback.classList.remove('is-error');
      feedback.textContent = 'Sending your inquiry…';
      if (submitBtn) submitBtn.disabled = true;

      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: accessKey,
            subject: mailSubject,
            from_name: name,
            name,
            email,
            project_type: topic,
            message
          })
        });
        const data = await res.json();
        if (res.ok && data.success) {
          feedback.classList.remove('is-error');
          feedback.textContent = `Message sent directly to ${PROFILE.name}. I will reply to ${email} shortly.`;
          showToast('Message sent');
          form.reset();
          return;
        }
      } catch {
        // Fall through to pre-filled WhatsApp / email handoff so no inquiry is lost
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    }

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    renderHandoffConfirmation(
      whatsappUrl,
      mailtoUrl,
      'Inquiry ready — opened pre-filled WhatsApp message. You can also use:'
    );
    showToast('Opening WhatsApp inquiry');
    form.reset();
  });
}

/* --------------------------------------------------------------------------
   13. Interactive FAQ Hairline Accordion (Process / About Page)
   -------------------------------------------------------------------------- */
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

/* --------------------------------------------------------------------------
   14. Interactive 3D Card Tilt & Draggable 3D Spatial Prism
   -------------------------------------------------------------------------- */
function init3DInteractions() {
  if (isMotionReduced()) return;

  // Interactive 3D pointer tilt on showcase & capability cards (composes cleanly with scroll 3D)
  if (!window.matchMedia('(hover: none)').matches) {
    const tiltCards = $$('.project-card, .capability-card');
    tiltCards.forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        if (isMotionReduced()) return;
        const rect = card.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        const rotY = nx * 8;
        const rotX = -ny * 6;
        card.style.setProperty('--h-rx', `${rotX.toFixed(2)}deg`);
        card.style.setProperty('--h-ry', `${rotY.toFixed(2)}deg`);
        card.style.setProperty('--h-ty', '-3px');
      });

      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--h-rx', '0deg');
        card.style.setProperty('--h-ry', '0deg');
        card.style.setProperty('--h-ty', '0px');
      });
    });
  }

  // Interactive drag-to-rotate 3D Spatial Prism (desktop + touch)
  const prismStage = $('#prism-stage');
  const prismRig = $('#prism-rig');
  if (prismStage && prismRig) {
    let startX = 0;
    let startY = 0;
    let curX = 0;
    let curY = 0;

    prismStage.addEventListener('pointerdown', (e) => {
      prismRig.dataset.dragging = 'true';
      startX = e.clientX;
      startY = e.clientY;
      prismStage.setPointerCapture?.(e.pointerId);
    });

    prismStage.addEventListener('pointermove', (e) => {
      if (!prismRig.dataset.dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      prismRig.style.transform = `rotateX(${(curX - dy * 0.45).toFixed(1)}deg) rotateY(${(curY + dx * 0.45).toFixed(1)}deg)`;
    });

    const release = (e) => {
      if (!prismRig.dataset.dragging) return;
      curY += (e.clientX - startX) * 0.45;
      curX -= (e.clientY - startY) * 0.45;
      delete prismRig.dataset.dragging;
    };

    prismStage.addEventListener('pointerup', release);
    prismStage.addEventListener('pointercancel', release);
  }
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
  initContact();
  initFaqAccordion();
  init3DInteractions();
});
