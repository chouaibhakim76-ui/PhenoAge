import type { MethylationLevel, MethylationSite, EnvironmentalFactors } from '../types'

// Markov transition matrix: probabilities of (current_state -> next_state)
// Modified by environmental pressure
interface TransitionMatrix {
  unmethylated: { unmethylated: number; partial: number; methylated: number }
  partial: { unmethylated: number; partial: number; methylated: number }
  methylated: { unmethylated: number; partial: number; methylated: number }
}

function getBaseMatrix(): TransitionMatrix {
  return {
    unmethylated: { unmethylated: 0.85, partial: 0.13, methylated: 0.02 },
    partial: { unmethylated: 0.10, partial: 0.70, methylated: 0.20 },
    methylated: { unmethylated: 0.02, partial: 0.08, methylated: 0.90 },
  }
}

// Environmental pressure: 0 = no pressure, 1 = max harmful pressure
// Shifts transitions toward methylation
export function modifyMatrix(
  base: TransitionMatrix,
  pressure: number // 0-1
): TransitionMatrix {
  const p = Math.max(0, Math.min(1, pressure))

  return {
    unmethylated: {
      unmethylated: base.unmethylated.unmethylated * (1 - p * 0.6),
      partial: base.unmethylated.partial + p * 0.35,
      methylated: base.unmethylated.methylated + p * 0.05,
    },
    partial: {
      unmethylated: base.partial.unmethylated * (1 - p * 0.8),
      partial: base.partial.partial * (1 - p * 0.3),
      methylated: base.partial.methylated + p * 0.35,
    },
    methylated: {
      unmethylated: base.methylated.unmethylated * (1 - p * 0.95),
      partial: base.methylated.partial * (1 - p * 0.7),
      methylated: Math.min(0.99, base.methylated.methylated + p * 0.08),
    },
  }
}

// Protective matrix: shifts toward de-methylation (when lifestyle is good)
export function modifyMatrixProtective(
  base: TransitionMatrix,
  protection: number // 0-1
): TransitionMatrix {
  const pp = Math.max(0, Math.min(1, protection))

  return {
    unmethylated: {
      unmethylated: Math.min(0.98, base.unmethylated.unmethylated + pp * 0.1),
      partial: base.unmethylated.partial * (1 - pp * 0.6),
      methylated: base.unmethylated.methylated * (1 - pp * 0.8),
    },
    partial: {
      unmethylated: base.partial.unmethylated + pp * 0.25,
      partial: base.partial.partial,
      methylated: base.partial.methylated * (1 - pp * 0.5),
    },
    methylated: {
      unmethylated: base.methylated.unmethylated + pp * 0.04,
      partial: base.methylated.partial + pp * 0.1,
      methylated: base.methylated.methylated * (1 - pp * 0.12),
    },
  }
}

function normalizeRow(row: { unmethylated: number; partial: number; methylated: number }) {
  const sum = row.unmethylated + row.partial + row.methylated
  return {
    unmethylated: row.unmethylated / sum,
    partial: row.partial / sum,
    methylated: row.methylated / sum,
  }
}

export function transitionSite(
  site: MethylationSite,
  pressure: number,
  protection: number,
  rng: () => number
): MethylationSite {
  if (site.locked) return { ...site, yearsInState: site.yearsInState + 1 }

  let matrix = getBaseMatrix()
  if (pressure > protection) {
    matrix = modifyMatrix(matrix, pressure - protection)
  } else {
    matrix = modifyMatrixProtective(matrix, protection - pressure)
  }

  const row = normalizeRow(matrix[site.state])
  const r = rng()
  let newState: MethylationLevel = site.state

  if (r < row.unmethylated) {
    newState = 'unmethylated'
  } else if (r < row.unmethylated + row.partial) {
    newState = 'partial'
  } else {
    newState = 'methylated'
  }

  const stateChanged = newState !== site.state
  const yearsInState = stateChanged ? 0 : site.yearsInState + 1

  // Lock if methylated for 10+ years
  const locked = newState === 'methylated' && yearsInState >= 10

  // Reversibility: locked marks can't reverse
  const reversible = !locked && newState !== 'methylated'

  // Risk contribution based on state
  const riskContribution =
    newState === 'unmethylated' ? 0 :
    newState === 'partial' ? 0.3 + (yearsInState * 0.02) :
    0.6 + (yearsInState * 0.03)

  return {
    ...site,
    state: newState,
    riskContribution: Math.min(1, riskContribution),
    reversible,
    yearsInState,
    locked,
  }
}

export function calculatePressure(
  factors: EnvironmentalFactors,
  drivers: string[]
): number {
  let totalPressure = 0
  let count = 0

  for (const driver of drivers) {
    switch (driver) {
      case 'stress':
        // Non-linear: stress=5 → 0.29 (was 0.50); stress=8 → 0.67; stress=10 → 1.0
        totalPressure += Math.pow(factors.stress / 10, 1.8)
        count++
        break
      case 'airPollution':
        totalPressure += Math.pow(factors.airPollution / 10, 1.8)
        count++
        break
      case 'diet':
        // High diet = LOW pressure (inverse); diet=8 → 0.05; diet=5 → 0.29
        totalPressure += Math.pow((10 - factors.diet) / 10, 1.8)
        count++
        break
      case 'smoking':
        totalPressure += factors.smoking ? 0.9 : 0
        count++
        break
      case 'exercise':
        // High exercise = LOW pressure; exercise=8 → 0.05; exercise=5 → 0.29
        totalPressure += Math.pow((10 - factors.exercise) / 10, 1.8)
        count++
        break
      case 'sleep':
        // High sleep = LOW pressure; sleep=8 → 0.05; sleep=5 → 0.29
        totalPressure += Math.pow((10 - factors.sleep) / 10, 1.8)
        count++
        break
      case 'age':
        // Age adds gradual pressure
        totalPressure += Math.min(1, (factors.age - 20) / 60)
        count++
        break
    }
  }

  return count > 0 ? totalPressure / count : 0
}

export function calculateProtection(factors: EnvironmentalFactors): number {
  // Square-root scaling: rewards even moderate scores; reaches high values for 7-8+
  const exerciseProtection = Math.sqrt(factors.exercise / 10) * 0.40
  const dietProtection     = Math.sqrt(factors.diet     / 10) * 0.28
  const sleepProtection    = Math.sqrt(factors.sleep    / 10) * 0.26
  const noSmokingProtection = factors.smoking ? 0 : 0.16
  // Bonus for genuinely low stress (hard to sustain, so small)
  const lowStressBonus = factors.stress < 5 ? ((5 - factors.stress) / 5) * 0.10 : 0

  return Math.min(0.95, exerciseProtection + dietProtection + sleepProtection + noSmokingProtection + lowStressBonus)
}

// Seeded PRNG for reproducible simulations
export function createRng(seed: number): () => number {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff
    return (s >>> 0) / 0xffffffff
  }
}
