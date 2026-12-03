// Phenotypic Age (Levine et al. 2018, Aging 10(4):573–591, doi:10.18632/aging.101414).
//
// Weights and units: the paper's Table 1. Full-precision constants: the BioAge
// R package (R/phenoage_calc.R, orig = TRUE), which reproduces the published
// formula. The model was fitted on US adults in NHANES III to predict
// mortality, so the output is a mortality-risk-equivalent age, not a
// diagnosis and not a DNA-methylation measurement.

import { MARKERS, MARKER_BY_ID, type MarkerId, type Markers } from './markers'

const INTERCEPT = -19.90667
const WEIGHTS: Record<MarkerId | 'age', number> = {
  albumin: -0.03359355, // g/L
  creatinine: 0.009506491, // µmol/L
  glucose: 0.1953192, // mmol/L
  crp: 0.09536762, // ln(mg/dL)
  lymphocytePct: -0.01199984, // %
  mcv: 0.02676401, // fL
  rdw: 0.3306156, // %
  alp: 0.001868778, // U/L
  wbc: 0.05542406, // 10^3 cells/µL
  age: 0.08035356, // years
}
const GAMMA = 0.007692696
const TEN_YEAR_HAZARD = 1.51714 // exp(120 * GAMMA) - 1, as written in the source
const AGE_INTERCEPT = 141.50225
const AGE_SLOPE = 0.090165
const AGE_SCALE = 0.0055305

/** CRP of zero has no logarithm; results below this are treated as this. */
export const CRP_FLOOR_MG_DL = 0.01

export interface PhenoAgeResult {
  phenoAge: number
  chronologicalAge: number
  /** phenoAge − chronologicalAge. Negative means "younger". */
  gap: number
  /** Model's 10-year mortality probability (the paper's mortality score). */
  mortalityScore: number
  /** Linear predictor of the Gompertz model. */
  xb: number
  notes: string[]
}

function term(id: MarkerId, value: number): number {
  return WEIGHTS[id] * (id === 'crp' ? Math.log(value) : value)
}

export function calculatePhenoAge(markers: Markers, age: number): PhenoAgeResult {
  const notes: string[] = []
  const inputs = { ...markers }
  if (!(inputs.crp >= CRP_FLOOR_MG_DL)) {
    inputs.crp = CRP_FLOOR_MG_DL
    notes.push(`CRP below ${CRP_FLOOR_MG_DL} mg/dL (${CRP_FLOOR_MG_DL * 10} mg/L) was set to that floor, because the formula uses its logarithm.`)
  }
  if (age < 20) {
    notes.push('The formula was developed on adults; under 20 it is an extrapolation.')
  }

  let xb = INTERCEPT + WEIGHTS.age * age
  for (const m of MARKERS) xb += term(m.id, inputs[m.id])

  // Published form: 141.50225 + ln(-0.0055305 · ln(1 − M)) / 0.090165, with
  // M = 1 − exp(−1.51714 · e^xb / γ). Substituting ln(1 − M) makes it linear
  // in xb, which stays finite even when M rounds to 1 in floating point.
  const cumulativeHazard = (TEN_YEAR_HAZARD * Math.exp(xb)) / GAMMA
  const mortalityScore = -Math.expm1(-cumulativeHazard)
  const phenoAge = AGE_INTERCEPT + (Math.log(AGE_SCALE * TEN_YEAR_HAZARD / GAMMA) + xb) / AGE_SLOPE

  return { phenoAge, chronologicalAge: age, gap: phenoAge - age, mortalityScore, xb, notes }
}

export function whatIf(markers: Markers, age: number, changes: Partial<Markers>): PhenoAgeResult {
  return calculatePhenoAge({ ...markers, ...changes }, age)
}

export interface MarkerEffect {
  marker: MarkerId
  /** Years this marker adds (positive) or removes (negative) versus its mid-range reference value. */
  years: number
}

/**
 * Because Phenotypic Age is linear in xb, each marker's contribution relative to
 * a reference value is exact and independent of the others.
 */
export function markerEffects(markers: Markers): MarkerEffect[] {
  return MARKERS.map((m) => {
    const value = Math.max(markers[m.id], m.id === 'crp' ? CRP_FLOOR_MG_DL : -Infinity)
    const years = (term(m.id, value) - term(m.id, MARKER_BY_ID[m.id].reference)) / AGE_SLOPE
    return { marker: m.id, years }
  }).sort((a, b) => b.years - a.years)
}

/**
 * Phenotypic Age of someone this age whose nine markers all sit at their
 * mid-range reference values. Phenotypic Age = this + sum of markerEffects().
 */
export function midRangePhenoAge(age: number): number {
  const reference = Object.fromEntries(MARKERS.map((m) => [m.id, m.reference])) as Markers
  return calculatePhenoAge(reference, age).phenoAge
}
