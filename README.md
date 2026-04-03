<div align="center">

# EpiGenome — Your Lifestyle Rewrites Your DNA

**A browser-based epigenetic simulation. Watch your daily choices methylate — and silence — your genes. Year by year.**

<br/>

[![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.2-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055ff?style=flat-square&logo=framer&logoColor=white)](https://www.framer.com/motion)
[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e?style=flat-square)](./LICENSE)

<br/>

*"Epigenetics is proof that your choices write biology. Every cigarette, every sleepless night, every moment of chronic stress — it leaves a mark on your DNA that can outlast you."*

<br/>

[![LinkedIn](https://img.shields.io/badge/LinkedIn-hakim--chouaib-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/hakim-chouaib/)

</div>

---

## What is EpiGenome?

EpiGenome is a **browser-based epigenetic simulation engine** that models how your lifestyle choices chemically modify your DNA — not by changing the sequence, but by attaching and removing methyl groups that turn genes on or off. It simulates up to 40 years of epigenetic drift across six real human gene regions, producing a biological age estimate, a per-gene risk breakdown, and a reversibility assessment — all grounded in published epigenetics research.

This is not a game. The underlying model uses a **Markov chain transition engine** where each CpG methylation site can be in one of three states: *unmethylated*, *partially methylated*, or *fully methylated* — and transitions between those states are driven by real environmental pressure calculations tuned to the published literature. Every simulation run uses a seeded PRNG: given the same profile, it always produces the same result. Change one factor, and the entire trajectory shifts.

The biological age estimate uses a methylation-burden formula inspired by Horvath's epigenetic clock methodology: the deviation of your actual methylation ratio from an age-appropriate baseline drives the biological-vs-chronological age gap. Live a healthy life → your biological age trails your chronological age. Smoke, sleep poorly, live under chronic stress → the gap reverses.

---

## Features

| Feature | Description |
|---|---|
| 7-step guided journey | Welcome → Profile → Live Simulation → Risk Breakdown → Lifestyle Intervention → Inheritance → Report |
| Live epigenetic simulation | Markov chain engine runs year-by-year, site-by-site methylation transitions across 6 real gene regions |
| Animated DNA strand | Continuous double-helix SVG rendered via `requestAnimationFrame` — methylation dots snap to helix curves in real time |
| Biological age clock | Epigenetic clock formula calculates how much older/younger your biology is vs. your chronological age |
| Risk breakdown | Per-gene risk scores, methylation percentages, reversibility potential, and top causal driver per region |
| Lifestyle intervention sandbox | Adjust sleep, exercise, diet, stress, smoking in real time and watch the DNA respond immediately |
| Inheritance module | Locked (irreversible) methylation marks visualized as heritable — what you pass to your children |
| Full epigenome report | Downloadable PDF-ready summary with scores, recommendations, and scientific context |
| 3D animated lifestyle icons | Custom SVG icon components for stress, diet, exercise, sleep, and smoking — animated dynamically with value |
| Specific slider labels | Sliders show real descriptions: "5× / week", "7–8 hrs / night" instead of plain numbers |
| Back navigation | Step back freely at any point — non-destructive, state is preserved |
| Shimmer, grain, particles | Film grain overlay, shimmer card highlights, animated floating particles, animated gradient heading text |

---

## The Six Gene Regions

| Gene | Full Name | Risk When Silenced | Key Drivers |
|---|---|---|---|
| **BRCA1** | Cancer Suppressor | Breast & ovarian cancer | Smoking, air pollution, stress |
| **FOXO3** | Longevity Gene | Cardiovascular disease, accelerated aging | Diet, exercise, sleep |
| **NR3C1** | Stress Response | Depression, immune dysfunction | Stress, sleep |
| **PPARγ** | Metabolic Regulator | Type 2 diabetes, obesity | Diet, exercise, age |
| **BDNF** | Brain Health | Alzheimer's, cognitive decline | Stress, sleep, exercise |
| **IL-6** | Inflammation Control | Chronic inflammation, autoimmune | All six factors |

Each gene has 8 CpG methylation sites. Sites can become locked (irreversible) after 10+ consecutive years of methylation — these are the marks that can be inherited by children.

---

## How the Engine Works

### Methylation State Machine

Each of the 48 CpG sites (8 per gene × 6 genes) is a node in a Markov transition chain with three states:

```
unmethylated  ←→  partially methylated  ←→  fully methylated (→ locked)
```

Every simulated year, each site computes its next state using a stochastic transition matrix:

```typescript
// Base matrix (no environmental pressure)
unmethylated → { unmethylated: 0.85, partial: 0.13, methylated: 0.02 }
partial      → { unmethylated: 0.10, partial: 0.70, methylated: 0.20 }
methylated   → { unmethylated: 0.02, partial: 0.08, methylated: 0.90 }

// Environmental pressure shifts columns toward methylation
// Protective (good lifestyle) shifts columns toward unmethylated
```

### Pressure and Protection

```typescript
// Pressure: non-linear — high values hit hard; mid-range modest
pressure = (stress/10)^1.8        // stress=5 → 0.29; stress=9 → 0.81
pressure = ((10-sleep)/10)^1.8    // sleep=8 → 0.05; sleep=4 → 0.43

// Protection: sqrt-scaling rewards even moderate healthy habits
protection = √(exercise/10) × 0.40
           + √(diet/10)     × 0.28
           + √(sleep/10)    × 0.26
           + (no smoking)   × 0.16   // max 0.95
```

When `protection > pressure`, the matrix shifts toward de-methylation. When `pressure > protection`, methylation accumulates increasingly. Locked sites (≥10 years methylated) are permanent for the rest of the simulation.

### Biological Age Formula

Based on Horvath epigenetic clock principles: the divergence between actual methylation ratio and an age-appropriate baseline directly translates into biological age offset.

```typescript
normalMethylation = 0.04 + (age - 20) × 0.006   // ~4% at age 20, ~16% at age 40

delta = actualRatio - normalMethylation

ageOffset = delta > 0 ? delta × 10 : delta × 16  // reward for being below baseline > penalty

// Direct lifestyle adjustments on top of methylation score:
exercise ≥ 8  →  −1.8 years
sleep ≥ 8     →  −1.6 years
diet ≥ 8      →  −1.4 years
smoking       →  +2.5 years
stress ≥ 8    →  +1.8 years
```

The formula allows up to **12 years younger** biologically. A 20-year-old with optimal lifestyle and short simulation will show biological age near or below chronological age — as the science predicts.

### Simulation Seeding

All stochastic transitions use a seeded linear congruential PRNG:

```typescript
createRng(seed = age × 1000 + stress × 100 + diet × 10 + exercise)
```

Identical profiles always reproduce identical simulations. Change any factor, the entire seed changes, the entire trajectory diverges.

---

## The Science Behind It

### What Is Epigenetics?

Your DNA sequence — the order of A, T, G, C bases across 3 billion base pairs — barely changes in your lifetime. What changes constantly are the *chemical modifications* that control whether genes are read at all. The most studied mechanism is **DNA methylation**: an enzyme adds a methyl group (CH₃) to cytosine bases at CpG dinucleotide sites, physically blocking gene transcription machinery. A silenced BRCA1 means lost cancer surveillance. A silenced FOXO3 means lost longevity signaling. A silenced BDNF means neurons stop reinforcing their connections.

### Epigenetic Clocks

Steve Horvath (UCLA, 2013) discovered that the methylation state of ~353 specific CpG sites predicts chronological age with remarkable precision — more accurately than any other biomarker. The deviation between predicted methylation age and chronological age correlates strongly with all-cause mortality, cancer incidence, and neurodegeneration. This "epigenetic clock" approach underpins EpiGenome's biological age calculation.

### Reversibility

Unlike mutations (permanent sequence changes), most methylation marks can be removed enzymatically. This is the profound promise of epigenetics: the damage done by poor lifestyle choices can, to a meaningful degree, be reversed. EpiGenome models this: every site tracks `reversible: boolean`. Sites methylated for fewer than 10 years remain reversible. The Lifestyle Intervention step demonstrates this — swap to better inputs and watch methylation lift in real time.

### Inheritance

The inheritance concern is real: epigenetic marks on sperm and egg cells can partially survive reprogramming during embryogenesis and be transmitted to offspring. EpiGenome's Inheritance step visualizes this: `locked` sites — the ones that have been methylated for 10+ consecutive simulation years — are marked as potentially heritable.

---

## Simulation Step Reference

### Step 1 — Profile

Input your current lifestyle:

| Parameter | Scale | Description |
|---|---|---|
| Age | Years (18–80) | Starting chronological age |
| Stress | 0–10 | Chronic daily stress level |
| Diet Quality | 0–10 | Whole foods vs. processed |
| Exercise | 0–10 | Physical activity frequency |
| Sleep Quality | 0–10 | Hours and restorative quality |
| Air Pollution | Low / Medium / High / Very High | Residential environment |
| Smoking | Yes / No | Current smoker status |
| Simulation Years | 5 / 10 / 20 / 40 | How far into the future to simulate |

All sliders show specific human-readable sublabels: "Zen · Almost zero stress", "Active · 5× / week", "Very good · 7–8 hrs / night".

### Step 2 — Simulation

The 48-site Markov engine runs. A progress timeline scrubs year by year, showing:

- Chronological vs. biological age in real time
- Overall epigenetic risk gauge (0–100%)
- Animated DNA strand with methylation dots tracking the helix curves
- Clickable gene regions with tooltip showing per-region state

### Step 3 — Risk Breakdown

Final state cards ranked by risk level, each showing:
- Methylation % reached
- Risk score (0–100%)
- Top causal factor (which of the 7 inputs drove this gene most)
- Reversibility potential (High / Moderate / Low based on locked site ratio)

### Step 4 — Lifestyle Intervention

An interactive sandbox. Adjust any factor live:
- The simulation re-runs immediately
- The DNA strand updates in real time
- Biological age delta displayed vs. original trajectory
- Changed tiles are highlighted with a gold badge

### Step 5 — Inheritance

A specialized visualization of which methylation marks are locked. With a second SVG helix showing the child-strand receiving them via animated connection lines.

### Step 6 — Report

Full summary export:
- Biological age final score
- Reversible vs. permanent methylation counts
- Top 3 highest-risk gene regions
- Personalized recommendations per risk factor
- Science context accordion

---

## Project Structure

```
projectgeno/
├── src/
│   ├── App.tsx                       # Root: step router, direction state, profile/result state
│   ├── main.tsx                      # React DOM entry point
│   ├── types/
│   │   └── index.ts                  # All shared types: UserProfile, GeneRegion, MethylationSite, SimulationResult, AppStep
│   ├── components/
│   │   ├── DNAStrand.tsx             # Animated rAF double-helix SVG; dots track helix curves in sync
│   │   ├── LifestyleIcons.tsx        # 5 animated 3D SVG icons: StressIcon, DietIcon, ExerciseIcon, SleepIcon, SmokingIcon
│   │   ├── BiologicalAgeCounter.tsx  # Animated age display with color-coded delta indicator
│   │   ├── GeneTooltip.tsx           # Viewport-aware per-region hover tooltip
│   │   ├── RiskCard.tsx              # Individual gene risk card with methylation arc gauge
│   │   ├── Navbar.tsx                # Fixed top nav with step progress dots and back navigation
│   │   └── StepTransition.tsx        # Framer Motion slide/fade wrapper for step changes
│   ├── steps/
│   │   ├── Welcome.tsx               # Hero: animated logo, DNA strand, floating particles, CTA
│   │   ├── Profile.tsx               # Lifestyle input form: sliders + labeled sublabels
│   │   ├── Simulation.tsx            # Live simulation playback with DNA strand + stats bar
│   │   ├── RiskBreakdown.tsx         # Risk card grid + biological age + summary paragraph
│   │   ├── LifestyleIntervention.tsx # Real-time lifestyle sandbox with 3D icon tiles
│   │   ├── Inheritance.tsx           # Locked mark inheritance visualization
│   │   └── Report.tsx                # Final full report with download + science accordion
│   ├── lib/
│   │   ├── methylationEngine.ts      # Top-level simulation runner; orchestrates all modules
│   │   ├── markovChain.ts            # Transition matrices, pressure/protection formulas, PRNG
│   │   ├── biologicalAge.ts          # Epigenetic clock formula: methylation burden → age offset
│   │   ├── geneRegions.ts            # 6 gene region definitions with sites, drivers, metadata
│   │   ├── riskCalculator.ts         # Risk aggregation, summary generation, recommendations
│   │   ├── labels.ts                 # [name, description] tuples for all 4 lifestyle factor sliders
│   │   └── reportGenerator.ts       # PDF-ready report string builder
│   └── styles/
│       └── index.css                 # Tailwind v4 @theme tokens + shimmer, grain, particles, action-card
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Tech Stack

| Layer | Technology | Version | Why |
|---|---|---|---|
| UI Framework | React | 19 | Concurrent rendering; transitions don't block the simulation loop |
| Language | TypeScript | 5.9 | Full static types from Markov matrices to component props; `verbatimModuleSyntax` enforced |
| Build Tool | Vite | 8 | Sub-second HMR; Tailwind v4 plugin integration; optimized production bundles |
| Styling | Tailwind CSS | 4.2 | `@theme` design tokens for warm palette; zero runtime overhead |
| Animations | Framer Motion | 12 | Spring-physics step transitions, layout animations, staggered card entrances |
| DNA Animation | requestAnimationFrame | native | Helix paths, rung positions, and methylation dot `cy` attributes all updated in a single RAF loop |

---

## Getting Started

```bash
# Clone
git clone https://github.com/chouaibhakim76-ui/EpiGenome.git
cd EpiGenome

# Install
npm install

# Develop
npm run dev
```

Open [http://localhost:5174](http://localhost:5174).

```bash
# Type check
npx tsc --noEmit

# Production build
npm run build

# Preview production build locally
npm run preview
```

**Requirements:** Node.js >= 18, npm >= 9

---

## Running a Simulation

1. **Click "Begin Your Journey"** on the welcome screen
2. **Fill in your profile** — age, stress, diet quality, exercise, sleep, air pollution environment, smoking status, and how many years ahead to simulate
3. **Watch the DNA strand evolve** — dots appear and brighten as methylation accumulates; year and biological age update in real time
4. **Click any gene region** during simulation to see its current methylation state, top driver, and disease associations
5. **Explore your risk breakdown** — sorted by severity, with reversibility assessments per gene
6. **Try the intervention sandbox** — increment any factor and watch biological age shift accordingly
7. **See the inheritance module** — locked marks visualized as heritable to children
8. **Download your report** — full summary with science context and personalized recommendations

---

## Design System

EpiGenome uses a warm parchment and amber palette — deliberately distinct from typical cold clinical aesthetics in health software.

| Token | Value | Usage |
|---|---|---|
| `--color-cream` | `#FBF7F0` | Page background |
| `--color-amber` | `#E8985A` | Primary accent, buttons, active states |
| `--color-coral` | `#E06B5E` | High risk, danger states, button gradient end |
| `--color-sage` | `#8BAA7F` | Positive / low risk / improvement states |
| `--color-gold` | `#D4A76A` | Secondary accent, DNA strand, borders |
| `--color-warm-brown` | `#3D2B1F` | Primary text |
| `--color-rose` | `#C07898` | DNA / genetics accent (Inheritance, third card) |
| `--font-display` | Playfair Display | Headings — editorial, biological |
| `--font-body` | DM Sans | Body — clean, readable |

Special CSS effects: `shimmer-sweep` (diagonal light sweep on hover), `float-particle` (ambient background orbs), `animated-gradient-text` (shifting gradient on hero heading), `grain-drift` (film grain texture on `body::after`).

---

## Limitations and Future Work

EpiGenome is a calibrated simulation, not a medical diagnostic tool. It does not model:

- **Individual genetic variation** — real CpG methylation propensity varies significantly between people based on genetic background and DNMT enzyme variants
- **Tissue specificity** — methylation patterns differ between cell types; the simulation uses a generalized whole-body estimate
- **Non-CpG methylation** — CHH and CHG methylation, prominent in neurons and early development, are not modeled
- **Demethylation enzymes** — TET enzyme activity (active demethylation) is approximated by the protective pressure formula but not modeled at the molecular level
- **Environmental specificity** — "air pollution" is a composite; particulate matter, ozone, and chemical composition have different epigenetic signatures
- **Real biomarker integration** — future version could import actual methylation array data (Illumina 450K / EPIC) to run the engine against a user's real CpG profile
- **Longitudinal validation** — the model produces qualitatively validated patterns but has not been calibrated against a clinical cohort
- **Mobile touch support** — the DNA strand interaction and slider precision are optimized for desktop

---

## License

MIT — see [LICENSE](./LICENSE) for full terms.

---

<div align="center">

Built by **Hakim Chouaib** — Health Informatics Researcher

[![LinkedIn](https://img.shields.io/badge/LinkedIn-hakim--chouaib-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/hakim-chouaib/)

*Built at the intersection of molecular biology, probabilistic modeling, and visual engineering.*

</div>
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
