import './styles/main.css';
import { siteConfig } from './config/siteConfig.js';
import { createBottleScene } from './three/bottleScene.js';
import { renderVesselArtwork, renderFormulaArtwork, renderDetailArtwork } from './components/artwork.js';

const state = {
  lang: 'EN',
  mode: 'endurance',
  reducedMotion:
    siteConfig.theme.reducedMotionDefault ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  cutawayPaused: false,
  activeStage: 0
};

const app = document.getElementById('app');

function renderApp() {
  const t = siteConfig.translations[state.lang];
  const modeData = siteConfig.modesContent[state.mode];

  app.innerHTML = `
    <header class="site-header" id="site-header">
      <a class="brand-mark" href="#hero" aria-label="${siteConfig.brand.name} Home">
        <span class="brand-dot" aria-hidden="true"></span>
        <span>${siteConfig.brand.name}</span>
      </a>

      <nav class="nav-center" aria-label="Primary navigation">
        <ul class="nav-links">
          ${siteConfig.navigation.links
            .map((link) => `<li><a href="${link.href}">${link.label}</a></li>`)
            .join('')}
        </ul>

        <div class="segmented-control" role="group" aria-label="Hydration profile">
          ${siteConfig.navigation.modes
            .map(
              (m) => `
            <button
              type="button"
              class="segmented-btn ${state.mode === m.id ? 'is-active' : ''}"
              data-mode="${m.id}"
              aria-pressed="${state.mode === m.id}"
            >${m.label}</button>
          `
            )
            .join('')}
        </div>
      </nav>

      <div class="nav-actions">
        <button
          type="button"
          class="icon-pill-btn"
          id="motion-toggle"
          aria-pressed="${state.reducedMotion}"
        >${state.reducedMotion ? 'Motion: Off' : 'Motion: On'}</button>

        <label for="lang-select" class="skip-link">Language</label>
        <select id="lang-select" class="lang-select" aria-label="Language selector">
          ${siteConfig.navigation.languages
            .map(
              (l) =>
                `<option value="${l.code}" ${state.lang === l.code ? 'selected' : ''}>${l.code}</option>`
            )
            .join('')}
        </select>

        <a class="cta-pill" href="#waitlist">${siteConfig.navigation.ctaLabel}</a>
      </div>
    </header>

    <main id="main-content">
      <!-- 1. Hero -->
      <section class="hero-section" id="hero" data-asset-slot="${siteConfig.assetSlots.hero.id}">
        <div class="hero-wordmark" aria-hidden="true">
          <span>${siteConfig.brand.name}</span>
        </div>

        <div class="hero-canvas-wrap">
          <canvas id="hero-webgl-canvas" aria-label="${siteConfig.assetSlots.hero.alt}"></canvas>
          <div class="webgl-fallback-card" id="hero-fallback">
            <strong>${siteConfig.brand.name}</strong>
            <p>${siteConfig.assetSlots.hero.alt}</p>
          </div>
        </div>

        <div class="hero-overlay">
          <span class="eyebrow" data-i18n="heroEyebrow">${t.heroEyebrow}</span>
          <h1 data-i18n="heroSubtitle">${t.heroSubtitle}</h1>
          <div class="scroll-cue">
            <span class="scroll-cue-line" aria-hidden="true"></span>
            <span data-i18n="scrollCue">${t.scrollCue}</span>
          </div>
        </div>
      </section>

      <!-- 2. One System, Two Parts -->
      <section class="section-shell" id="two-parts">
        <div class="two-parts-header">
          <div>
            <span class="eyebrow" data-i18n="twoPartsEyebrow">${t.twoPartsEyebrow}</span>
            <h2 class="section-heading" data-i18n="twoPartsTitle">${t.twoPartsTitle}</h2>
          </div>
          <p class="section-lead">${siteConfig.twoParts.lead}</p>
        </div>

        <div class="two-parts-grid">
          <article class="part-card" data-asset-slot="${siteConfig.twoParts.parts[0].slotId}">
            <div class="part-media">
              ${
                siteConfig.assetSlots.vessel.imageUrl
                  ? `<img src="${siteConfig.assetSlots.vessel.imageUrl}" alt="${siteConfig.assetSlots.vessel.alt}" loading="lazy" />`
                  : renderVesselArtwork()
              }
            </div>
            <div class="part-body">
              <span class="part-tag">${siteConfig.twoParts.parts[0].tag}</span>
              <h3>${siteConfig.twoParts.parts[0].title}</h3>
              <p>${siteConfig.twoParts.parts[0].description}</p>
            </div>
          </article>

          <article class="part-card" data-asset-slot="${siteConfig.twoParts.parts[1].slotId}">
            <div class="part-media">
              ${
                siteConfig.assetSlots.formula.imageUrl
                  ? `<img src="${siteConfig.assetSlots.formula.imageUrl}" alt="${siteConfig.assetSlots.formula.alt}" loading="lazy" />`
                  : renderFormulaArtwork()
              }
            </div>
            <div class="part-body">
              <span class="part-tag">${siteConfig.twoParts.parts[1].tag}</span>
              <h3>${siteConfig.twoParts.parts[1].title}</h3>
              <p>${siteConfig.twoParts.parts[1].description}</p>
            </div>
          </article>
        </div>
      </section>

      <!-- 3. Internal Architecture / Cutaway -->
      <section class="cutaway-track" id="cutaway" data-asset-slot="${siteConfig.assetSlots.cutaway.id}">
        <div class="cutaway-sticky">
          <div class="cutaway-viewport">
            <canvas id="cutaway-webgl-canvas" aria-label="${siteConfig.assetSlots.cutaway.alt}"></canvas>
            <div class="webgl-fallback-card" id="cutaway-fallback">
              <strong>Internal Cutaway</strong>
              <p>${siteConfig.assetSlots.cutaway.alt}</p>
            </div>

            <div class="cutaway-controls" aria-label="Cutaway sequence controls">
              <div class="cutaway-step-btns" role="group" aria-label="Select cutaway stage">
                ${siteConfig.cutawayStages
                  .map(
                    (s, idx) => `
                  <button
                    type="button"
                    class="cutaway-step-btn ${idx === 0 ? 'is-active' : ''}"
                    data-stage="${idx}"
                  >${s.step}</button>
                `
                  )
                  .join('')}
              </div>
              <button type="button" class="cutaway-step-btn" id="cutaway-pause-btn">
                Pause Sequence
              </button>
            </div>
          </div>

          <div>
            <span class="eyebrow" data-i18n="cutawayEyebrow">${t.cutawayEyebrow}</span>
            <h2 class="section-heading" data-i18n="cutawayTitle">${t.cutawayTitle}</h2>
            <div class="cutaway-stages" id="cutaway-stages">
              ${siteConfig.cutawayStages
                .map(
                  (stage, idx) => `
                <article class="stage-item ${idx === 0 ? 'is-active' : ''}" data-stage-card="${idx}" tabindex="0">
                  <div class="stage-item-header">
                    <span class="stage-num">${stage.step}</span>
                    <h3>${stage.title}</h3>
                  </div>
                  <p>${stage.description}</p>
                </article>
              `
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Dark Atmospheric Telemetry Section -->
      <section class="telemetry-section" id="telemetry" data-asset-slot="${siteConfig.assetSlots.telemetry.id}">
        <div class="section-shell">
          <span class="eyebrow" data-i18n="telemetryEyebrow">${t.telemetryEyebrow}</span>
          <h2 class="section-heading" data-i18n="telemetryTitle">${t.telemetryTitle}</h2>
          <p class="section-lead" id="telemetry-summary">${modeData.telemetrySummary}</p>

          <div class="telemetry-grid">
            <div class="telemetry-panel">
              <div>
                <span class="profile-badge" id="telemetry-badge">${modeData.badge}</span>
                <p style="color:#a0a7b5; margin-top:20px; font-size:0.95rem;">
                  Switch between Endurance and Recovery profiles in the header or below to inspect how mineral ratios adapt to sweat rate.
                </p>
                <div class="segmented-control" style="margin-top:16px;" role="group" aria-label="Telemetry profile toggle">
                  ${siteConfig.navigation.modes
                    .map(
                      (m) => `
                    <button
                      type="button"
                      class="segmented-btn ${state.mode === m.id ? 'is-active' : ''}"
                      data-mode="${m.id}"
                    >${m.label}</button>
                  `
                    )
                    .join('')}
                </div>
              </div>

              <div class="telemetry-stats-row">
                <div>
                  <span class="telemetry-stat-label">Osmolality</span>
                  <span class="telemetry-stat-val" id="stat-osmolality">${modeData.osmolality}</span>
                </div>
                <div>
                  <span class="telemetry-stat-label">Energy / 500 ml</span>
                  <span class="telemetry-stat-val" id="stat-calories">${modeData.calories}</span>
                </div>
              </div>
            </div>

            <div class="telemetry-panel">
              <div class="metric-bars" id="telemetry-bars">
                ${renderMetricBars(modeData.metrics)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 5. Craft & Material Details -->
      <section class="section-shell" id="details" data-asset-slot="${siteConfig.assetSlots.detail.id}">
        <span class="eyebrow" data-i18n="detailEyebrow">${t.detailEyebrow}</span>
        <h2 class="section-heading" data-i18n="detailTitle">${t.detailTitle}</h2>

        <div class="details-grid">
          ${siteConfig.details
            .map(
              (item) => `
            <article class="detail-card">
              <div class="detail-visual">${renderDetailArtwork(item.id)}</div>
              <div class="detail-meta">
                <span>${item.tag}</span>
                <span>${item.spec}</span>
              </div>
              <h3>${item.title}</h3>
              <p>${item.description}</p>
            </article>
          `
            )
            .join('')}
        </div>
      </section>

      <!-- 6. Technical Parameters -->
      <section class="params-section" id="parameters" data-asset-slot="${siteConfig.assetSlots.parameters.id}">
        <div class="section-shell">
          <span class="eyebrow" data-i18n="paramsEyebrow">${t.paramsEyebrow}</span>
          <h2 class="section-heading" data-i18n="paramsTitle">${t.paramsTitle}</h2>

          <div class="params-grid">
            ${siteConfig.parameters
              .map(
                (p) => `
              <div class="param-cell">
                <span class="param-label">${p.label}</span>
                <span class="param-value">${p.value}</span>
                <span class="param-note">${p.note}</span>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- 7. Waitlist Ending -->
      <section class="section-shell" id="waitlist">
        <div class="waitlist-card">
          <span class="eyebrow" data-i18n="waitlistEyebrow">${t.waitlistEyebrow}</span>
          <h2 class="section-heading" data-i18n="waitlistTitle">${t.waitlistTitle}</h2>
          <p class="section-lead" data-i18n="waitlistSubtitle">${t.waitlistSubtitle}</p>

          <form class="waitlist-form" id="waitlist-form" novalidate>
            <label for="waitlist-email" class="skip-link">Email address</label>
            <input
              id="waitlist-email"
              class="waitlist-input"
              type="email"
              required
              placeholder="${t.waitlistPlaceholder}"
              autocomplete="email"
            />
            <button type="submit" class="waitlist-submit" data-i18n="waitlistButton">
              ${t.waitlistButton}
            </button>
          </form>
          <p class="waitlist-status" id="waitlist-status" role="status" aria-live="polite"></p>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <span>${siteConfig.brand.name} · ${siteConfig.brand.conceptNotice}</span>
      <ul class="footer-links">
        ${siteConfig.footer.links
          .map((link) => `<li><a href="${link.href}">${link.label}</a></li>`)
          .join('')}
      </ul>
    </footer>
  `;
}

function renderMetricBars(metrics) {
  return metrics
    .map(
      (m) => `
    <div class="metric-row">
      <div class="metric-row-top">
        <span class="metric-name">${m.label}</span>
        <span>
          <span class="metric-value">${m.value}</span>
          <span class="metric-unit">${m.unit}</span>
        </span>
      </div>
      <div class="metric-track" role="progressbar" aria-valuenow="${Math.round(m.ratio * 100)}" aria-valuemin="0" aria-valuemax="100" aria-label="${m.label}">
        <div class="metric-fill" style="width: ${Math.round(m.ratio * 100)}%"></div>
      </div>
    </div>
  `
    )
    .join('');
}

renderApp();

// Mount Three.js scenes
const heroCanvas = document.getElementById('hero-webgl-canvas');
const cutawayCanvas = document.getElementById('cutaway-webgl-canvas');

const heroScene = createBottleScene(heroCanvas, {
  mode: 'hero',
  onFallback: () => document.getElementById('hero-fallback')?.classList.add('is-visible')
});

const cutawayScene = createBottleScene(cutawayCanvas, {
  mode: 'cutaway',
  onFallback: () => document.getElementById('cutaway-fallback')?.classList.add('is-visible')
});

function syncReducedMotion() {
  document.body.classList.toggle('is-reduced-motion', state.reducedMotion);
  heroScene?.setReducedMotion(state.reducedMotion);
  cutawayScene?.setReducedMotion(state.reducedMotion);
  const btn = document.getElementById('motion-toggle');
  if (btn) {
    btn.setAttribute('aria-pressed', String(state.reducedMotion));
    btn.textContent = state.reducedMotion ? 'Motion: Off' : 'Motion: On';
  }
}

syncReducedMotion();

// Mode switching (Endurance / Recovery)
document.addEventListener('click', (e) => {
  const modeBtn = e.target.closest('[data-mode]');
  if (modeBtn) {
    state.mode = modeBtn.dataset.mode;
    const data = siteConfig.modesContent[state.mode];

    document.querySelectorAll('[data-mode]').forEach((btn) => {
      const active = btn.dataset.mode === state.mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    document.getElementById('telemetry-badge').textContent = data.badge;
    document.getElementById('telemetry-summary').textContent = data.telemetrySummary;
    document.getElementById('stat-osmolality').textContent = data.osmolality;
    document.getElementById('stat-calories').textContent = data.calories;
    document.getElementById('telemetry-bars').innerHTML = renderMetricBars(data.metrics);
  }
});

// Language switching
document.getElementById('lang-select').addEventListener('change', (e) => {
  state.lang = e.target.value;
  const t = siteConfig.translations[state.lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key]) el.textContent = t[key];
  });
  const emailInput = document.getElementById('waitlist-email');
  if (emailInput) emailInput.placeholder = t.waitlistPlaceholder;
});

// Motion toggle
document.getElementById('motion-toggle').addEventListener('click', () => {
  state.reducedMotion = !state.reducedMotion;
  syncReducedMotion();
});

// Cutaway stage selection & pause button
function setCutawayStage(idx, updateThree = true) {
  state.activeStage = idx;
  document.querySelectorAll('[data-stage-card]').forEach((card) => {
    card.classList.toggle('is-active', Number(card.dataset.stageCard) === idx);
  });
  document.querySelectorAll('[data-stage]').forEach((btn) => {
    btn.classList.toggle('is-active', Number(btn.dataset.stage) === idx);
  });
  if (updateThree) {
    const progress = idx / Math.max(1, siteConfig.cutawayStages.length - 1);
    cutawayScene?.setProgress(progress);
  }
}

document.querySelectorAll('[data-stage], [data-stage-card]').forEach((el) => {
  el.addEventListener('click', () => {
    const idx = Number(el.dataset.stage ?? el.dataset.stageCard);
    setCutawayStage(idx, true);
  });
});

const pauseBtn = document.getElementById('cutaway-pause-btn');
pauseBtn.addEventListener('click', () => {
  state.cutawayPaused = !state.cutawayPaused;
  pauseBtn.textContent = state.cutawayPaused ? 'Resume Scroll' : 'Pause Sequence';
});

// Scroll-linked updates (works identically forward and backward)
const heroEl = document.getElementById('hero');
const cutawayEl = document.getElementById('cutaway');
const telemetryEl = document.getElementById('telemetry');
const headerEl = document.getElementById('site-header');

function handleScroll() {
  const scrollY = window.scrollY;
  const vh = window.innerHeight || 800;

  // Hero scroll progress
  if (heroEl) {
    const heroRect = heroEl.getBoundingClientRect();
    const heroProgress = Math.min(1, Math.max(0, -heroRect.top / vh));
    heroScene?.setProgress(heroProgress);
  }

  // Cutaway scroll progress
  if (cutawayEl && !state.cutawayPaused) {
    const rect = cutawayEl.getBoundingClientRect();
    const scrollable = Math.max(1, cutawayEl.offsetHeight - vh);
    const p = Math.min(1, Math.max(0, -rect.top / scrollable));
    cutawayScene?.setProgress(p);

    const stageIdx = Math.min(
      siteConfig.cutawayStages.length - 1,
      Math.floor(p * siteConfig.cutawayStages.length)
    );
    if (stageIdx !== state.activeStage) {
      setCutawayStage(stageIdx, false);
    }
  }

  // Header dark theme when over charcoal telemetry section
  if (telemetryEl && headerEl) {
    const tRect = telemetryEl.getBoundingClientRect();
    const inDark = tRect.top <= 72 && tRect.bottom > 72;
    headerEl.classList.toggle('is-dark', inDark);
  }
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

// Waitlist form handling
document.getElementById('waitlist-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('waitlist-email');
  const status = document.getElementById('waitlist-status');
  const email = input.value.trim();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    status.textContent = 'Please enter a valid email address.';
    status.classList.add('is-error');
    input.focus();
    return;
  }

  status.classList.remove('is-error');
  status.textContent = `Reserved for ${email} — Batch 01 priority confirmation recorded locally.`;
  input.value = '';
});
