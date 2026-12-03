# PhenoAge

Work out your **Phenotypic Age** from a routine blood test, see which results push it up or down, try what-if values, and track it across tests. Everything runs in the browser. Nothing you enter leaves your device.

Not medical advice and not a diagnosis.

## What it calculates

Phenotypic Age (Levine et al., 2018) combines calendar age with nine routine blood markers into a single number: the age at which the average person in the US NHANES III data had the same predicted mortality risk.

| Marker | Unit in the formula | Also accepted |
|---|---|---|
| Albumin | g/L | g/dL |
| Creatinine | µmol/L | mg/dL |
| Glucose | mmol/L | mg/dL |
| C-reactive protein (natural log) | mg/dL | mg/L |
| Lymphocytes | % of WBC | |
| Mean cell volume | fL | |
| Red cell distribution width | % | |
| Alkaline phosphatase | U/L | |
| White blood cells | 10³/µL | 10⁹/L |

Sources for the numbers:

- Weights and units: Levine ME et al., *An epigenetic biomarker of aging for lifespan and healthspan*, Aging 2018;10(4):573–591, Table 1. doi:10.18632/aging.101414
- Full-precision constants: the BioAge R package (`R/phenoage_calc.R`, `orig = TRUE`).

The same paper trained **DNAm PhenoAge**, an epigenetic clock that predicts this score from DNA methylation. This app uses the blood-chemistry version and does not measure DNA.

### Features

- Unit switching per marker, with conversion of the value already entered
- Plausibility checks that catch unit mix-ups (e.g. albumin typed in g/dL into a g/L field)
- **What moves it**: an exact split of the result into a mid-range baseline plus years added or removed by each marker. Exact because Phenotypic Age is linear in the model's predictor.
- **What-if**: change one marker and see the new Phenotypic Age on the ruler
- Saved results in `localStorage`, a gap-over-time chart, JSON export/import, print summary

### Limitations

- A population risk model, fitted on US adults. Not validated for individual clinical decisions.
- One test is noisy (infections raise CRP and WBC). Look at trends over several tests.
- What-if results show the formula, not causal health effects.
- The typical ranges shown are broad adult ranges, not your lab's.
- CRP below 0.01 mg/dL (0.1 mg/L) is set to that floor because the formula takes its logarithm.

## Commands

```bash
npm install
npm run dev      # dev server
npm test         # formula, unit, validation and storage tests
npm run lint
npm run build    # type-check + production build
```

## Structure

```text
src/
  lib/phenoage.ts     Formula, what-if, per-marker effects
  lib/markers.ts      Marker definitions, units, ranges, validation
  lib/history.ts      Saved results (localStorage) with schema checks
  lib/format.ts       Number formatting
  components/         AgeRuler, MarkerRow, Drivers, WhatIf, History, About
  App.tsx             Page and state
tests/run-tests.mjs   Tests; expected values computed independently in Python from the BioAge expression
```
