import type { GeneRegion, EnvironmentalFactors, SimulationYear, SimulationResult, UserProfile } from '../types'
import { createGeneRegions } from './geneRegions'
import { transitionSite, calculatePressure, calculateProtection, createRng } from './markovChain'
import { calculateBiologicalAge } from './biologicalAge'
import { calculateRisk, generateSummary, generateRecommendations } from './riskCalculator'

export function runSimulation(profile: UserProfile): SimulationResult {
  const rng = createRng(profile.age * 1000 + profile.stress * 100 + profile.diet * 10 + profile.exercise)
  let regions = createGeneRegions()
  const years: SimulationYear[] = []

  const factors: EnvironmentalFactors = {
    stress: profile.stress,
    airPollution: profile.airPollution,
    diet: profile.diet,
    smoking: profile.smoking,
    exercise: profile.exercise,
    sleep: profile.sleep,
    age: profile.age,
  }

  // Initial state (year 0)
  years.push({
    year: 0,
    chronologicalAge: profile.age,
    biologicalAge: profile.age,
    overallRisk: 0,
    regions: deepCloneRegions(regions),
  })

  const globalProtection = calculateProtection(factors)

  for (let y = 1; y <= profile.simulationYears; y++) {
    const currentAge = profile.age + y
    const agingFactors = { ...factors, age: currentAge }

    regions = regions.map(region => {
      const pressure = calculatePressure(agingFactors, region.drivers as string[])
      const sites = region.sites.map(site =>
        transitionSite(site, pressure * region.baseTransitionRate * 12, globalProtection, rng)
      )
      return { ...region, sites }
    })

    const overallRisk = calculateRisk(regions)
    const biologicalAge = calculateBiologicalAge(currentAge, regions, factors)

    years.push({
      year: y,
      chronologicalAge: currentAge,
      biologicalAge: Math.round(biologicalAge * 10) / 10,
      overallRisk: Math.round(overallRisk * 1000) / 10,
      regions: deepCloneRegions(regions),
    })
  }

  const finalYear = years[years.length - 1]
  const regionRisks = finalYear.regions.map(r => ({
    regionId: r.id,
    risk: Math.round(getRegionRisk(r) * 1000) / 10,
    methylationPercent: Math.round(getRegionMethylation(r) * 100),
  }))

  return {
    years,
    finalBiologicalAge: finalYear.biologicalAge,
    finalChronologicalAge: finalYear.chronologicalAge,
    overallRisk: finalYear.overallRisk,
    regionRisks,
    summary: generateSummary(profile, finalYear, regionRisks),
    recommendations: generateRecommendations(profile, regionRisks),
  }
}

export function runInterventionSimulation(
  profile: UserProfile,
  improvedProfile: UserProfile
): { current: SimulationResult; improved: SimulationResult } {
  return {
    current: runSimulation(profile),
    improved: runSimulation(improvedProfile),
  }
}

function deepCloneRegions(regions: GeneRegion[]): GeneRegion[] {
  return regions.map(r => ({
    ...r,
    sites: r.sites.map(s => ({ ...s })),
  }))
}

export function getRegionRisk(region: GeneRegion): number {
  const totalRisk = region.sites.reduce((sum, s) => sum + s.riskContribution, 0)
  return totalRisk / region.sites.length
}

export function getRegionMethylation(region: GeneRegion): number {
  const methylated = region.sites.filter(s => s.state !== 'unmethylated').length
  return methylated / region.sites.length
}
