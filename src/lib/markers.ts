// The nine blood markers used by Phenotypic Age (Levine et al. 2018, Table 1),
// the unit each enters the formula in, and the common alternatives labs report.

export type MarkerId =
  | 'albumin'
  | 'creatinine'
  | 'glucose'
  | 'crp'
  | 'lymphocytePct'
  | 'mcv'
  | 'rdw'
  | 'alp'
  | 'wbc'

export type Markers = Record<MarkerId, number>

export interface UnitOption {
  label: string
  /** Multiply a value in this unit by `factor` to get the model unit. */
  factor: number
}

export interface MarkerDef {
  id: MarkerId
  name: string
  short: string
  /** Unit the formula expects. Always the first entry in `units`. */
  modelUnit: string
  units: UnitOption[]
  /** Values outside this range are almost certainly a typo or a unit mix-up. */
  plausible: [number, number]
  /** Typical adult lab reference range, in the model unit. Labs differ. */
  typical: [number, number]
  /** Mid-range value used as the comparison point for "years added". */
  reference: number
  /** What a higher value does to Phenotypic Age. */
  direction: 'higher-older' | 'higher-younger'
  what: string
  hint?: string
}

export const MARKERS: MarkerDef[] = [
  {
    id: 'albumin',
    name: 'Albumin',
    short: 'ALB',
    modelUnit: 'g/L',
    units: [
      { label: 'g/L', factor: 1 },
      { label: 'g/dL', factor: 10 },
    ],
    plausible: [15, 60],
    typical: [35, 50],
    reference: 42.5,
    direction: 'higher-younger',
    what: 'Main blood protein, made by the liver. Low values track inflammation and poor nutrition.',
  },
  {
    id: 'creatinine',
    name: 'Creatinine',
    short: 'CREA',
    modelUnit: 'µmol/L',
    units: [
      { label: 'µmol/L', factor: 1 },
      { label: 'mg/dL', factor: 88.4 },
    ],
    plausible: [20, 1000],
    typical: [60, 110],
    reference: 85,
    direction: 'higher-older',
    what: 'Waste product cleared by the kidneys. Higher values can mean lower kidney filtration (or more muscle).',
  },
  {
    id: 'glucose',
    name: 'Glucose',
    short: 'GLU',
    modelUnit: 'mmol/L',
    units: [
      { label: 'mmol/L', factor: 1 },
      { label: 'mg/dL', factor: 1 / 18.016 },
    ],
    plausible: [1.5, 35],
    typical: [3.9, 5.6],
    reference: 4.75,
    direction: 'higher-older',
    what: 'Blood sugar. Persistently high values reflect insulin resistance or diabetes.',
  },
  {
    id: 'crp',
    name: 'C-reactive protein',
    short: 'CRP',
    modelUnit: 'mg/dL',
    units: [
      { label: 'mg/dL', factor: 1 },
      { label: 'mg/L', factor: 0.1 },
    ],
    plausible: [0, 30],
    typical: [0, 0.3],
    reference: 0.1,
    direction: 'higher-older',
    what: 'Marker of inflammation. Enters the formula as a logarithm, so halving it matters as much at 0.2 as at 2.',
    hint: 'Most labs report CRP in mg/L. A recent infection can raise it for weeks.',
  },
  {
    id: 'lymphocytePct',
    name: 'Lymphocytes',
    short: 'LYM%',
    modelUnit: '%',
    units: [{ label: '% of WBC', factor: 1 }],
    plausible: [1, 90],
    typical: [20, 40],
    reference: 30,
    direction: 'higher-younger',
    what: 'Share of white cells that are lymphocytes. The share tends to fall with age.',
    hint: 'Only have an absolute count? % = lymphocytes ÷ WBC × 100.',
  },
  {
    id: 'mcv',
    name: 'Mean cell volume',
    short: 'MCV',
    modelUnit: 'fL',
    units: [{ label: 'fL', factor: 1 }],
    plausible: [50, 140],
    typical: [80, 100],
    reference: 90,
    direction: 'higher-older',
    what: 'Average size of red blood cells. Rises with age, alcohol use and low B12 or folate.',
  },
  {
    id: 'rdw',
    name: 'Red cell distribution width',
    short: 'RDW',
    modelUnit: '%',
    units: [{ label: '%', factor: 1 }],
    plausible: [8, 35],
    typical: [11.5, 14.5],
    reference: 13,
    direction: 'higher-older',
    what: 'How much red cells vary in size. Carries the largest weight per unit in the formula.',
    hint: 'Use RDW-CV (%). RDW-SD is reported in fL and is a different measure.',
  },
  {
    id: 'alp',
    name: 'Alkaline phosphatase',
    short: 'ALP',
    modelUnit: 'U/L',
    units: [{ label: 'U/L', factor: 1 }],
    plausible: [10, 1500],
    typical: [40, 130],
    reference: 85,
    direction: 'higher-older',
    what: 'Enzyme from liver and bone. Raised by liver or bone turnover problems.',
  },
  {
    id: 'wbc',
    name: 'White blood cells',
    short: 'WBC',
    modelUnit: '10³/µL',
    units: [
      { label: '10³/µL', factor: 1 },
      { label: '10⁹/L', factor: 1 },
    ],
    plausible: [0.5, 100],
    typical: [4, 11],
    reference: 7,
    direction: 'higher-older',
    what: 'Total white cell count. Higher counts within the normal range track low-grade inflammation.',
  },
]

export const MARKER_BY_ID = Object.fromEntries(MARKERS.map((m) => [m.id, m])) as Record<MarkerId, MarkerDef>

function unitFor(id: MarkerId, unit: string): UnitOption {
  const option = MARKER_BY_ID[id].units.find((u) => u.label === unit)
  if (!option) throw new Error(`Unknown unit "${unit}" for ${id}`)
  return option
}

export function toModelUnits(id: MarkerId, value: number, unit: string): number {
  return value * unitFor(id, unit).factor
}

export function fromModelUnits(id: MarkerId, value: number, unit: string): number {
  return value / unitFor(id, unit).factor
}

export type Validation = { ok: true } | { ok: false; message: string }

/** Checks a value already in the model unit. `unit` only changes the message. */
export function validateMarker(id: MarkerId, value: number, unit?: string): Validation {
  const def = MARKER_BY_ID[id]
  if (!Number.isFinite(value)) return { ok: false, message: 'Enter a number' }
  const [lo, hi] = def.plausible
  if (value < lo || value > hi) {
    const shown = unit ?? def.units[0].label
    const show = (v: number) => String(Number(fromModelUnits(id, v, shown).toPrecision(3)))
    return { ok: false, message: `Outside ${show(lo)}–${show(hi)} ${shown}. Check the unit.` }
  }
  return { ok: true }
}

export function isTypical(id: MarkerId, value: number): boolean {
  const [lo, hi] = MARKER_BY_ID[id].typical
  return value >= lo && value <= hi
}
