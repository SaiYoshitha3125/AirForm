/**
 * Procedural architectural studio SVG illustrations for replaceable media slots.
 * Swap any slot by setting an imageUrl in src/config/siteConfig.js.
 */

export function renderVesselArtwork() {
  return `
    <svg viewBox="0 0 640 480" role="img" aria-label="HYDRAFORM insulated active bottle on a minimalist track surface">
      <defs>
        <linearGradient id="trackBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f2f4f8" />
          <stop offset="68%" stop-color="#e5e9f0" />
          <stop offset="100%" stop-color="#d5dbe5" />
        </linearGradient>
        <linearGradient id="metalBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#b4bcc8" />
          <stop offset="30%" stop-color="#eef1f5" />
          <stop offset="58%" stop-color="#cfd5df" />
          <stop offset="100%" stop-color="#9ca5b4" />
        </linearGradient>
        <radialGradient id="floorShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="rgba(22,24,29,0.22)" />
          <stop offset="100%" stop-color="rgba(22,24,29,0)" />
        </radialGradient>
      </defs>
      <rect width="640" height="480" fill="url(#trackBg)" />
      <!-- Architectural track lines -->
      <line x1="0" y1="350" x2="640" y2="350" stroke="#c7ced9" stroke-width="1.5" />
      <line x1="0" y1="382" x2="640" y2="382" stroke="#cfd5df" stroke-width="1" />
      <line x1="0" y1="418" x2="640" y2="418" stroke="#cfd5df" stroke-width="1" />
      <!-- Soft contact shadow -->
      <ellipse cx="320" cy="364" rx="110" ry="18" fill="url(#floorShadow)" />
      <!-- Bottle silhouette -->
      <g transform="translate(262, 88)">
        <!-- Cap -->
        <rect x="26" y="0" width="64" height="34" rx="6" fill="#20242c" />
        <rect x="40" y="-12" width="36" height="14" rx="4" fill="#cfd5df" />
        <!-- Mineral seal -->
        <rect x="28" y="34" width="60" height="5" rx="2" fill="#3b82f6" />
        <!-- Tapered shoulder -->
        <path d="M26 39 L90 39 L112 74 L4 74 Z" fill="url(#metalBody)" />
        <!-- Main cylinder -->
        <rect x="4" y="74" width="108" height="192" rx="4" fill="url(#metalBody)" />
        <!-- Grip band -->
        <rect x="4" y="168" width="108" height="42" fill="#20242c" />
        <!-- Base -->
        <rect x="4" y="266" width="108" height="12" rx="4" fill="#20242c" />
      </g>
    </svg>
  `;
}

export function renderFormulaArtwork() {
  return `
    <svg viewBox="0 0 640 480" role="img" aria-label="HYDRAFORM precision-dosed electrolyte core ampoules on an architectural stone counter">
      <defs>
        <linearGradient id="counterBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f7f8fa" />
          <stop offset="100%" stop-color="#e3e7ee" />
        </linearGradient>
        <linearGradient id="podGlass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="rgba(255,255,255,0.85)" />
          <stop offset="50%" stop-color="rgba(219,234,254,0.75)" />
          <stop offset="100%" stop-color="rgba(147,197,253,0.55)" />
        </linearGradient>
        <linearGradient id="podLiquid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#60a5fa" />
          <stop offset="100%" stop-color="#2563eb" />
        </linearGradient>
      </defs>
      <rect width="640" height="480" fill="url(#counterBg)" />
      <!-- Stone plinth -->
      <rect x="70" y="316" width="500" height="164" rx="12" fill="#eceef2" stroke="#d5dbe5" />
      <!-- Three mineral ampoules -->
      ${[175, 290, 405]
        .map(
          (x, idx) => `
        <g transform="translate(${x}, ${140 + idx * 8})">
          <ellipse cx="30" cy="184" rx="34" ry="8" fill="rgba(22,24,29,0.1)" />
          <rect x="12" y="0" width="36" height="18" rx="4" fill="#20242c" />
          <rect x="4" y="18" width="52" height="160" rx="18" fill="url(#podGlass)" stroke="#cbd5e1" stroke-width="1.5" />
          <rect x="10" y="68" width="40" height="102" rx="12" fill="url(#podLiquid)" opacity="${0.85 - idx * 0.1}" />
          <line x1="16" y1="42" x2="28" y2="42" stroke="#64748b" stroke-width="1.5" />
          <line x1="16" y1="54" x2="24" y2="54" stroke="#64748b" stroke-width="1.5" />
        </g>
      `
        )
        .join('')}
    </svg>
  `;
}

export function renderDetailArtwork(id) {
  if (id === 'collar') {
    return `
      <svg viewBox="0 0 400 250" role="img" aria-label="Close-up of knurled anodized cap collar">
        <rect width="400" height="250" fill="#e8ecf2" />
        <rect x="60" y="55" width="280" height="110" rx="14" fill="#20242c" />
        ${Array.from({ length: 22 })
          .map((_, i) => `<line x1="${74 + i * 12}" y1="68" x2="${74 + i * 12}" y2="152" stroke="#374151" stroke-width="2" />`)
          .join('')}
        <rect x="75" y="165" width="250" height="12" rx="4" fill="#3b82f6" />
        <rect x="50" y="177" width="300" height="73" fill="#cfd5df" />
      </svg>
    `;
  }
  if (id === 'ticks') {
    return `
      <svg viewBox="0 0 400 250" role="img" aria-label="Laser-etched volume calibration ticks">
        <defs>
          <linearGradient id="steelTick" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#c8cfd9" />
            <stop offset="50%" stop-color="#eef1f5" />
            <stop offset="100%" stop-color="#b9c1ce" />
          </linearGradient>
        </defs>
        <rect width="400" height="250" fill="url(#steelTick)" />
        <line x1="130" y1="45" x2="195" y2="45" stroke="#16181d" stroke-width="2" />
        <text x="210" y="50" fill="#16181d" font-family="monospace" font-size="14">500 ML</text>
        <line x1="130" y1="95" x2="175" y2="95" stroke="#475569" stroke-width="1.5" />
        <line x1="130" y1="145" x2="195" y2="145" stroke="#16181d" stroke-width="2" />
        <text x="210" y="150" fill="#16181d" font-family="monospace" font-size="14">300 ML</text>
        <line x1="130" y1="195" x2="175" y2="195" stroke="#475569" stroke-width="1.5" />
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 400 250" role="img" aria-label="Brushed mineral metal grain finish">
      <defs>
        <linearGradient id="grainMetal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#d8dde5" />
          <stop offset="50%" stop-color="#f3f5f8" />
          <stop offset="100%" stop-color="#bfc7d4" />
        </linearGradient>
      </defs>
      <rect width="400" height="250" fill="url(#grainMetal)" />
      ${Array.from({ length: 18 })
        .map((_, i) => `<line x1="0" y1="${12 + i * 14}" x2="400" y2="${12 + i * 14}" stroke="rgba(22,24,29,0.05)" stroke-width="1" />`)
        .join('')}
      <circle cx="200" cy="125" r="56" fill="none" stroke="rgba(37,99,235,0.3)" stroke-width="1.5" />
      <circle cx="200" cy="125" r="34" fill="rgba(255,255,255,0.45)" />
    </svg>
  `;
}
