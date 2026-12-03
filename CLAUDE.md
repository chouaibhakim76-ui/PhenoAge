# PhenoAge

Browser-only calculator for Phenotypic Age (Levine 2018) from nine blood markers. Vite + React 19 + TypeScript, plain CSS, no backend.

## Commands

- `npm test`: node:assert tests loaded through Vite (`tests/run-tests.mjs`)
- `npm run lint`, `npm run build` (runs `tsc -b`)
- Dev server: `.claude/launch.json` config `phenoage` (port 5179)

## Rules

- Formula constants live only in `src/lib/phenoage.ts`. Do not change them without a primary source. Expected test values come from an independent Python transcription of the BioAge R expression, never from this code.
- Every marker value inside the engine is in the paper's units (`modelUnit` in `src/lib/markers.ts`). Conversion happens only at the UI boundary.
- No claims in the UI without a source. Typical ranges are broad adult ranges and are labelled that way.
- Nothing is sent over the network: no analytics, no remote fonts (fonts are self-hosted via @fontsource).
- `.archive/` (gitignored) holds the old simulation's reference renders and tests. The old engine is in git history and `stash@{0}`.
