export type MethylationLevel = 'unmethylated' | 'partial' | 'methylated'

export interface MethylationSite {
  position: number
  state: MethylationLevel
  riskContribution: number
  reversible: boolean
  yearsInState: number
  locked: boolean
}

export interface GeneRegion {
  id: string
  name: string
  fullName: string
  description: string
  riskDescription: string
  diseases: string[]
  drivers: (keyof EnvironmentalFactors)[]
  sites: MethylationSite[]
  baseTransitionRate: number
  color: string
}

export interface EnvironmentalFactors {
  stress: number
  airPollution: number
  diet: number
  smoking: boolean
  exercise: number
  sleep: number
  age: number
}

export interface SimulationYear {
  year: number
  chronologicalAge: number
  biologicalAge: number
  overallRisk: number
  regions: GeneRegion[]
}

export interface SimulationResult {
  years: SimulationYear[]
  finalBiologicalAge: number
  finalChronologicalAge: number
  overallRisk: number
  regionRisks: { regionId: string; risk: number; methylationPercent: number }[]
  summary: string
  recommendations: string[]
}

export interface UserProfile {
  age: number
  stress: number
  diet: number
  exercise: number
  sleep: number
  airPollution: number
  smoking: boolean
  simulationYears: number
}

export type AppStep = 0 | 1 | 2 | 3 | 4 | 5 | 6
