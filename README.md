# PhenoAge

**How old does your blood test say you are?**

Enter nine values from a routine blood test and get your **Phenotypic Age**, a published, validated measure of biological age (Levine et al., 2018). The app shows which results push that age up or down, lets you try what-if values, and tracks it across tests. Everything runs in your browser. Nothing you enter leaves your device.

**Live:** [epi-genome.vercel.app](https://epi-genome.vercel.app)

![PhenoAge calculator with a blood panel entered and the result panel showing a Phenotypic Age 6.8 years above calendar age](docs/screenshots/overview.png)

> Not medical advice and not a diagnosis. Screenshots use made-up example values.

## What you get

<table>
<tr>
<td width="55%" valign="top">

### Your result, explained

- **Age ruler**: your calendar age and your Phenotypic Age on one scale, with the gap between them
- **What moves it**: the result split into a mid-range baseline plus the years each marker adds or removes. The split is exact, because Phenotypic Age is linear in the model's predictor.
- **What-if**: change one marker and see the new age on the ruler (the dashed dot)

</td>
<td width="45%">

![Result panel with age ruler, per-marker breakdown and what-if slider](docs/screenshots/result.png)

</td>
</tr>
</table>

### Track it over time

Save a result after each blood test. The chart shows whether your gap is moving. Export and import as JSON to keep a backup or move it between browsers.

![Saved results chart and table showing the gap falling from +6.8 to −4.2 years over three tests](docs/screenshots/history.png)

### Works on your phone

<img src="docs/screenshots/mobile.png" alt="Result view on a phone-sized screen" width="300">

### Built for real lab reports

- Inputs grouped the way blood is drawn: the **chemistry panel** (gold-top tube) and the **full blood count** (lavender-top tube)
- Per-marker unit picker: mg/dL or mmol/L, g/dL or g/L, mg/L or mg/dL for CRP, and so on
- Plausibility checks that catch unit mix-ups, e.g. albumin 4.2 typed into a g/L field
- Each value shown against a typical adult range
- Print summary

## The science

Phenotypic Age combines calendar age with nine blood markers. The result is the age at which the average person in the US NHANES III survey had the same predicted mortality risk.

| Marker | Unit in the formula | Also accepted |
|---|---|---|
| Albumin | g/L | g/dL |
| Creatinine | µmol/L | mg/dL |
| Glucose | mmol/L | mg/dL |
| C-reactive protein (natural log) | mg/dL | mg/L |
| Lymphocytes | % of white cells | |
| Mean cell volume | fL | |
| Red cell distribution width | % | |
| Alkaline phosphatase | U/L | |
| White blood cells | 10³/µL | 10⁹/L |

```
xb = −19.907 − 0.0336·albumin + 0.0095·creatinine + 0.1953·glucose + 0.0954·ln(CRP)
     − 0.0120·lymphocyte% + 0.0268·MCV + 0.3306·RDW + 0.00188·ALP + 0.0554·WBC + 0.0804·age
M  = 1 − exp(−1.51714 · e^xb / 0.0076927)
Phenotypic Age = 141.50 + ln(−0.0055305 · ln(1 − M)) / 0.090165
```

The same paper trained **DNAm PhenoAge**, an epigenetic clock that predicts this score from DNA methylation. This app uses the blood-chemistry version and does not measure DNA.

**Sources**

- Levine ME et al. An epigenetic biomarker of aging for lifespan and healthspan. *Aging* 2018;10(4):573–591, Table 1. [doi:10.18632/aging.101414](https://doi.org/10.18632/aging.101414)
- Full-precision constants: the [BioAge R package](https://github.com/dayoonkwon/BioAge) (`R/phenoage_calc.R`, `orig = TRUE`)

### Limitations

- A population risk model fitted on US adults. It is not validated for individual clinical decisions.
- One test is noisy (a recent infection raises CRP and white cells). Trends over several tests mean more.
- What-if results show what the formula does, not what would happen to your health.
- The typical ranges shown are broad adult ranges, not your lab's.
- CRP below 0.01 mg/dL (0.1 mg/L) is set to that floor, because the formula takes its logarithm.

## Development

```bash
npm install
npm run dev      # dev server
npm test         # formula, unit conversion, validation and storage tests
npm run lint
npm run build    # type-check + production build
```

The test expectations were computed independently in Python from the BioAge R expression, not from this code.

```text
src/
  lib/phenoage.ts     Formula, what-if, per-marker breakdown
  lib/markers.ts      Marker definitions, units, ranges, validation
  lib/history.ts      Saved results (localStorage) with schema checks
  lib/format.ts       Number and date formatting
  components/         AgeRuler, MarkerRow, Drivers, WhatIf, History, About
  App.tsx             Page and state
tests/run-tests.mjs   Tests
docs/screenshots/     README images
```

Stack: Vite, React 19, TypeScript, plain CSS, IBM Plex Sans (self-hosted). No backend, no analytics.
