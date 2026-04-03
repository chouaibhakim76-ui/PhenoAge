import type { GeneRegion, EnvironmentalFactors } from '../types'

export function calculateBiologicalAge(
  chronologicalAge: number,
  regions: GeneRegion[],
  factors: EnvironmentalFactors
): number {
  // Calculate methylation burden across all regions
  let totalMethylation = 0
  let totalSites = 0
  let lockedCount = 0

  for (const region of regions) {
    for (const site of region.sites) {
      totalSites++
      if (site.state === 'partial') totalMethylation += 0.5
      if (site.state === 'methylated') totalMethylation += 1.0
      if (site.locked) lockedCount++
    }
  }

  const methylationRatio = totalMethylation / totalSites
  const lockedRatio = lockedCount / totalSites

  // Age-appropriate baseline: near-zero at 20, slowly climbing with age
  // A healthy 20-year-old has almost no epigenetic damage — start very low
  const normalMethylation = 0.04 + (chronologicalAge - 20) * 0.006

  const delta = methylationRatio - normalMethylation

  // Smaller multipliers — delta of 0.1 above normal ≈ +1 year older
  // Bigger reward for being under normal than penalty for being over
  let ageOffset = delta > 0 ? delta * 10 : delta * 16

  // Locked (irreversible) sites compound accelerated aging
  ageOffset += lockedRatio * 6

  // ── Lifestyle direct adjustments — properly calibrated ──────────
  // Exercise
  if      (factors.exercise >= 8) ageOffset -= 1.8
  else if (factors.exercise >= 7) ageOffset -= 1.2
  else if (factors.exercise <= 3) ageOffset += 1.5

  // Diet
  if      (factors.diet >= 8) ageOffset -= 1.4
  else if (factors.diet >= 7) ageOffset -= 0.9
  else if (factors.diet <= 3) ageOffset += 1.2

  // Sleep
  if      (factors.sleep >= 8) ageOffset -= 1.6
  else if (factors.sleep >= 7) ageOffset -= 1.0
  else if (factors.sleep <= 4) ageOffset += 1.8

  // Smoking — well-evidenced ~10-year accelerator over lifetime
  if (factors.smoking) ageOffset += 2.5

  // Stress — significant but not explosive for moderate levels
  if      (factors.stress >= 8) ageOffset += 1.8
  else if (factors.stress >= 6) ageOffset += 0.8
  else if (factors.stress <= 2) ageOffset -= 0.5

  // Air pollution — documented epigenetic modifier
  if      (factors.airPollution >= 8) ageOffset += 1.0
  else if (factors.airPollution >= 6) ageOffset += 0.4

  // Allow up to 12 years younger biologically (very healthy person)
  return Math.max(chronologicalAge - 12, chronologicalAge + ageOffset)
}

