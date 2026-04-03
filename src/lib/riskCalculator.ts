import type { GeneRegion, SimulationYear, UserProfile } from '../types'

export function calculateRisk(regions: GeneRegion[]): number {
  let totalRisk = 0
  let totalSites = 0

  for (const region of regions) {
    for (const site of region.sites) {
      totalRisk += site.riskContribution
      totalSites++
    }
  }

  return totalSites > 0 ? totalRisk / totalSites : 0
}

export function generateSummary(
  profile: UserProfile,
  finalYear: SimulationYear,
  regionRisks: { regionId: string; risk: number; methylationPercent: number }[]
): string {
  const ageDiff = Math.round(finalYear.biologicalAge - finalYear.chronologicalAge)
  const sorted = [...regionRisks].sort((a, b) => b.risk - a.risk)
  const top = sorted.slice(0, 2)

  const riskFactors: string[] = []
  if (profile.stress >= 6) riskFactors.push('chronic stress')
  if (profile.sleep <= 4) riskFactors.push('poor sleep')
  if (profile.diet <= 4) riskFactors.push('poor diet')
  if (profile.smoking) riskFactors.push('smoking')
  if (profile.airPollution >= 7) riskFactors.push('high pollution exposure')
  if (profile.exercise <= 3) riskFactors.push('sedentary lifestyle')

  const ageStatement = ageDiff > 0
    ? `Your biological age is approximately ${Math.abs(ageDiff)} years older than your chronological age of ${finalYear.chronologicalAge}.`
    : ageDiff < 0
    ? `Your biological age is approximately ${Math.abs(ageDiff)} years younger than your chronological age of ${finalYear.chronologicalAge}. Well done.`
    : `Your biological age matches your chronological age of ${finalYear.chronologicalAge}.`

  const factorStr = riskFactors.length > 0
    ? `Your ${riskFactors.join(' and ')} ${riskFactors.length === 1 ? 'is' : 'are'} your biggest risk ${riskFactors.length === 1 ? 'factor' : 'factors'}, particularly affecting your ${top.map(t => t.regionId).join(' and ')} regions.`
    : 'Your lifestyle factors are relatively balanced, keeping your epigenetic risk low.'

  return `${ageStatement} ${factorStr} Over ${profile.simulationYears} years, your ${top[0]?.regionId || 'BRCA1'} region shows ${top[0]?.methylationPercent || 0}% methylation, which ${(top[0]?.risk || 0) > 30 ? 'warrants attention' : 'remains manageable'}.`
}

export function generateRecommendations(
  profile: UserProfile,
  regionRisks: { regionId: string; risk: number; methylationPercent: number }[]
): string[] {
  const recs: string[] = []
  const sorted = [...regionRisks].sort((a, b) => b.risk - a.risk)

  if (profile.stress >= 6) {
    recs.push('Reduce chronic stress through mindfulness, meditation, or therapy — this directly affects your NR3C1 and BDNF methylation.')
  }
  if (profile.sleep <= 5) {
    recs.push('Prioritize 7-9 hours of quality sleep. Poor sleep disrupts methylation across multiple gene regions.')
  }
  if (profile.exercise <= 4) {
    recs.push('Increase physical activity to at least 150 minutes per week. Exercise actively removes harmful methyl tags.')
  }
  if (profile.diet <= 5) {
    recs.push('Improve your diet with folate-rich foods, omega-3s, and antioxidants — these support healthy methylation patterns.')
  }
  if (profile.smoking) {
    recs.push('Quit smoking. Tobacco accelerates BRCA1 methylation and dramatically increases cancer risk.')
  }
  if (profile.airPollution >= 6) {
    recs.push('Minimize air pollution exposure with air purifiers and limiting outdoor activity during high-pollution periods.')
  }

  if (recs.length === 0) {
    recs.push('Maintain your current healthy lifestyle — your methylation patterns are well-managed.')
  }

  // Add region-specific rec
  if (sorted[0] && sorted[0].risk > 20) {
    const r = sorted[0]
    recs.push(`Pay special attention to your ${r.regionId} region (${r.risk}% risk). Targeted lifestyle changes can still reverse ${r.methylationPercent < 60 ? 'most' : 'some'} of the accumulated methylation.`)
  }

  return recs.slice(0, 3)
}
