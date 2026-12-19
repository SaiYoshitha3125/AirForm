/**
 * Central configuration for HYDRAFORM.
 * Edit brand names, copy, modes, translations, technical parameters,
 * theme tokens, and replaceable 3D/media asset slots here.
 */
export const siteConfig = {
  brand: {
    name: 'HYDRAFORM',
    tagline: 'Precision Hydration System',
    batchLabel: 'Batch 01',
    conceptNotice: 'Concept industrial product showcase — replaceable branding and media slots.'
  },

  theme: {
    canvasLight: '#f6f7f9',
    panelLight: '#eceef2',
    inkDark: '#16181d',
    inkMuted: '#5b616e',
    charcoalBg: '#111317',
    charcoalSurface: '#181b21',
    accentIce: '#3b82f6',
    accentIceSoft: '#93c5fd',
    reducedMotionDefault: false
  },

  assetSlots: {
    hero: {
      id: 'drink-hero',
      modelUrl: null, // Optional: '/models/hydraform-bottle.glb'
      alt: 'HYDRAFORM brushed aluminum hydration vessel in studio lighting'
    },
    vessel: {
      id: 'drink-vessel',
      imageUrl: null,
      alt: 'HYDRAFORM insulated active bottle on a minimalist track surface'
    },
    formula: {
      id: 'drink-formula',
      imageUrl: null,
      alt: 'HYDRAFORM precision-dosed electrolyte core ampoules on an architectural stone counter'
    },
    cutaway: {
      id: 'drink-cutaway',
      modelUrl: null,
      alt: 'Exploded cutaway of the HYDRAFORM vessel showing cap, vacuum shell, diffuser, and isotonic fluid'
    },
    telemetry: {
      id: 'drink-telemetry',
      alt: 'Electrolyte ratio and hydration pacing telemetry display'
    },
    detail: {
      id: 'drink-detail',
      alt: 'Close-up material details of knurled collar, laser-etched ticks, and brushed 304 steel'
    },
    parameters: {
      id: 'drink-parameters',
      alt: 'Technical parameters specification grid'
    }
  },

  navigation: {
    modes: [
      { id: 'endurance', label: 'Endurance' },
      { id: 'recovery', label: 'Recovery' }
    ],
    languages: [
      { code: 'EN', label: 'English' },
      { code: 'DE', label: 'Deutsch' },
      { code: 'JP', label: '日本語' }
    ],
    ctaLabel: 'Reserve Batch 01',
    links: [
      { label: 'System', href: '#two-parts' },
      { label: 'Architecture', href: '#cutaway' },
      { label: 'Formula', href: '#telemetry' },
      { label: 'Specs', href: '#parameters' }
    ]
  },

  translations: {
    EN: {
      heroEyebrow: 'Isotonic Hydration Hardware',
      heroSubtitle: 'Engineered electrolyte delivery in a brushed-aluminum thermal vessel.',
      scrollCue: 'Scroll to explore architecture',
      twoPartsEyebrow: '01 — System',
      twoPartsTitle: 'One system, two parts.',
      cutawayEyebrow: '02 — Internal Architecture',
      cutawayTitle: 'Designed from the fluid column out.',
      telemetryEyebrow: '03 — Formula & Telemetry',
      telemetryTitle: 'Balanced for rapid uptake.',
      detailEyebrow: '04 — Craft & Materials',
      detailTitle: 'Machined for daily miles.',
      paramsEyebrow: '05 — Technical Parameters',
      paramsTitle: 'Measured to the milligram.',
      waitlistEyebrow: '06 — Early Access',
      waitlistTitle: 'Reserve Batch 01.',
      waitlistSubtitle: 'Join the priority allocation list for the first production run.',
      waitlistPlaceholder: 'Enter your email address',
      waitlistButton: 'Join Waitlist'
    },
    DE: {
      heroEyebrow: 'Isotonische Hydrations-Hardware',
      heroSubtitle: 'Präzise Elektrolytversorgung in einem gebürsteten Aluminium-Thermogefäß.',
      scrollCue: 'Scrollen zum Entdecken',
      twoPartsEyebrow: '01 — System',
      twoPartsTitle: 'Ein System, zwei Teile.',
      cutawayEyebrow: '02 — Innenarchitektur',
      cutawayTitle: 'Von der Flüssigkeitssäule aus gedacht.',
      telemetryEyebrow: '03 — Formel & Telemetrie',
      telemetryTitle: 'Abgestimmt auf schnelle Aufnahme.',
      detailEyebrow: '04 — Verarbeitung & Material',
      detailTitle: 'Gefräst für tägliche Distanzen.',
      paramsEyebrow: '05 — Technische Parameter',
      paramsTitle: 'Auf das Milligramm genau.',
      waitlistEyebrow: '06 — Vorabzugang',
      waitlistTitle: 'Batch 01 reservieren.',
      waitlistSubtitle: 'Tragen Sie sich für die erste Produktionsserie ein.',
      waitlistPlaceholder: 'E-Mail-Adresse eingeben',
      waitlistButton: 'Auf die Warteliste'
    },
    JP: {
      heroEyebrow: 'アイソトニック・ハイドレーション',
      heroSubtitle: '精密な電解質バランスとヘアライン仕上げのアルミボトル。',
      scrollCue: 'スクロールして構造を見る',
      twoPartsEyebrow: '01 — システム',
      twoPartsTitle: 'ひとつのシステム、ふたつの要素。',
      cutawayEyebrow: '02 — 内部構造',
      cutawayTitle: '流体コラムから設計された構造。',
      telemetryEyebrow: '03 — フォーミュラとテレメトリー',
      telemetryTitle: '素早い吸収のための配合。',
      detailEyebrow: '04 — 素材と造形',
      detailTitle: '毎日の走行に耐える精密加工。',
      paramsEyebrow: '05 — 技術仕様',
      paramsTitle: 'ミリグラム単位の設計値。',
      waitlistEyebrow: '06 — 先行案内',
      waitlistTitle: 'Batch 01 を予約する。',
      waitlistSubtitle: '初回生産分の優先案内リストに登録してください。',
      waitlistPlaceholder: 'メールアドレスを入力',
      waitlistButton: 'ウェイトリストに登録'
    }
  },

  modesContent: {
    endurance: {
      badge: 'Endurance Profile · 240 mOsm/kg',
      telemetrySummary:
        'Hypotonic-to-isotonic mineral curve tuned for sustained output. High sodium bioavailability offsets sweat loss without gastric heaviness.',
      metrics: [
        { label: 'Sodium', value: '650', unit: 'mg / 500 ml', ratio: 0.86 },
        { label: 'Potassium', value: '220', unit: 'mg / 500 ml', ratio: 0.58 },
        { label: 'Magnesium', value: '60', unit: 'mg / 500 ml', ratio: 0.42 }
      ],
      osmolality: '240 mOsm/kg',
      calories: '15 kcal'
    },
    recovery: {
      badge: 'Recovery Profile · 270 mOsm/kg',
      telemetrySummary:
        'Post-session cellular rehydration blend pairing chelated magnesium and potassium with trace zinc to restore neuromuscular balance.',
      metrics: [
        { label: 'Sodium', value: '420', unit: 'mg / 500 ml', ratio: 0.62 },
        { label: 'Potassium', value: '340', unit: 'mg / 500 ml', ratio: 0.84 },
        { label: 'Magnesium', value: '110', unit: 'mg / 500 ml', ratio: 0.76 }
      ],
      osmolality: '270 mOsm/kg',
      calories: '25 kcal'
    }
  },

  twoParts: {
    lead: 'Separating the thermal vessel from the active mineral core keeps every sip cold, unoxidized, and dosed to your session.',
    parts: [
      {
        slotId: 'drink-vessel',
        tag: 'Part 01 · The Vessel',
        title: 'Double-wall brushed 304 steel & aluminum.',
        description:
          'Condensation-free exterior with a tapered grip geometry that fits standard cage mounts and gym lockers alike.'
      },
      {
        slotId: 'drink-formula',
        tag: 'Part 02 · Electrolyte Core',
        title: 'Zero-clump micro-dosed mineral pod.',
        description:
          'Hermetically sealed mineral concentrate dissolves cleanly in cold water within seconds—no artificial dyes or chalky residue.'
      }
    ]
  },

  cutawayStages: [
    {
      step: '01',
      title: 'Knurled Leak-Proof Cap & Flow Valve',
      description:
        'CNC-machined 6061-T6 aluminum collar with a high-flow silicone bite-free spout and quarter-turn pressure release.'
    },
    {
      step: '02',
      title: 'Double-Wall Vacuum Shell',
      description:
        '2.2 mm vacuum-insulated cavity locks beverage temperature at 4 °C for up to 18 hours without outer condensation.'
    },
    {
      step: '03',
      title: 'Micro-Diffuser & Mineral Core',
      description:
        'Helical internal baffle creates laminar swirl on a single shake, dispersing electrolytes evenly across the fluid column.'
    },
    {
      step: '04',
      title: 'Rapid Isotonic Fluid Column',
      description:
        '500 ml calibrated chamber formulated at 240 mOsm/kg for rapid gastric emptying and immediate plasma uptake.'
    }
  ],

  details: [
    {
      id: 'collar',
      tag: '01 · Collar',
      title: 'Knurled Leak-Proof Cap',
      description: 'Precision 0.4 mm diamond knurling ensures wet-hand torque control mid-stride.',
      spec: '6061-T6 Anodized'
    },
    {
      id: 'ticks',
      tag: '02 · Calibration',
      title: 'Laser-Etched Volume Ticks',
      description: 'Internal and external 100 ml graduations resist abrasion over thousands of wash cycles.',
      spec: '100–500 ml'
    },
    {
      id: 'finish',
      tag: '03 · Surface',
      title: 'Brushed Mineral Finish',
      description: 'Bead-blasted matte grip band paired with satin-brushed vertical grain.',
      spec: 'Ra 0.8 μm'
    }
  ],

  parameters: [
    { label: 'Capacity', value: '500 ml', note: 'Calibrated internal chamber' },
    { label: 'Osmolality', value: '240 mOsm/kg', note: 'Isotonic endurance baseline' },
    { label: 'Sodium', value: '650 mg', note: 'Sea-mineral sodium citrate' },
    { label: 'Potassium', value: '220 mg', note: 'Potassium chloride & citrate' },
    { label: 'Magnesium', value: '60 mg', note: 'Chelated magnesium bisglycinate' },
    { label: 'Sugar / Calories', value: '0 g / 15 kcal', note: 'Zero refined sugars or dyes' },
    { label: 'Vessel Material', value: '304 Steel + Al', note: 'Recycled food-grade alloy' },
    { label: 'Thermal Retention', value: '18 Hours Cold', note: 'Double-wall vacuum barrier' }
  ],

  footer: {
    links: [
      { label: 'System', href: '#two-parts' },
      { label: 'Architecture', href: '#cutaway' },
      { label: 'Parameters', href: '#parameters' },
      { label: 'Waitlist', href: '#waitlist' }
    ]
  }
};
