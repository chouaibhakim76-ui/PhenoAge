import type { GeneRegion } from '../types'

export function createGeneRegions(): GeneRegion[] {
  return [
    {
      id: 'BRCA1',
      name: 'BRCA1',
      fullName: 'Cancer Suppressor',
      description: 'BRCA1 repairs damaged DNA and suppresses tumor growth. When silenced by methylation, cells lose a critical defense against cancer.',
      riskDescription: 'Breast & ovarian cancer risk',
      diseases: ['Breast cancer', 'Ovarian cancer'],
      drivers: ['smoking', 'airPollution', 'stress'],
      sites: createSites(8, 0),
      baseTransitionRate: 0.08,
      color: '#E06B5E',
    },
    {
      id: 'FOXO3',
      name: 'FOXO3',
      fullName: 'Longevity Gene',
      description: 'FOXO3 is a key longevity gene that protects against cellular aging. Active FOXO3 is associated with longer, healthier lifespans.',
      riskDescription: 'Cardiovascular & accelerated aging',
      diseases: ['Cardiovascular disease', 'Accelerated aging'],
      drivers: ['diet', 'exercise', 'sleep'],
      sites: createSites(8, 8),
      baseTransitionRate: 0.06,
      color: '#D4A76A',
    },
    {
      id: 'NR3C1',
      name: 'NR3C1',
      fullName: 'Stress Response',
      description: 'NR3C1 encodes the glucocorticoid receptor, essential for regulating your stress response. Silencing leads to chronic cortisol overload.',
      riskDescription: 'Depression & immune dysfunction',
      diseases: ['Depression', 'Immune dysfunction'],
      drivers: ['stress', 'sleep'],
      sites: createSites(8, 16),
      baseTransitionRate: 0.09,
      color: '#C07898',
    },
    {
      id: 'PPARG',
      name: 'PPARγ',
      fullName: 'Metabolic Regulator',
      description: 'PPARγ controls fat storage and glucose metabolism. Methylation disrupts metabolic balance, driving insulin resistance.',
      riskDescription: 'Type 2 diabetes & obesity',
      diseases: ['Type 2 diabetes', 'Obesity'],
      drivers: ['diet', 'exercise', 'age'],
      sites: createSites(8, 24),
      baseTransitionRate: 0.07,
      color: '#8BAA7F',
    },
    {
      id: 'BDNF',
      name: 'BDNF',
      fullName: 'Brain Health',
      description: 'BDNF supports neuron growth and cognitive function. Methylation silences this gene, accelerating cognitive decline.',
      riskDescription: "Alzheimer's & cognitive decline",
      diseases: ["Alzheimer's disease", 'Cognitive decline'],
      drivers: ['stress', 'sleep', 'exercise'],
      sites: createSites(8, 32),
      baseTransitionRate: 0.07,
      color: '#7B9EC4',
    },
    {
      id: 'IL6',
      name: 'IL-6',
      fullName: 'Inflammation Control',
      description: 'IL-6 regulates inflammation. When its control region is methylated, chronic low-grade inflammation drives disease across the body.',
      riskDescription: 'Chronic inflammation & autoimmune',
      diseases: ['Chronic inflammation', 'Autoimmune disorders'],
      drivers: ['stress', 'airPollution', 'diet', 'smoking', 'exercise', 'sleep'],
      sites: createSites(8, 40),
      baseTransitionRate: 0.05,
      color: '#E8985A',
    },
  ]
}

function createSites(count: number, offset: number) {
  return Array.from({ length: count }, (_, i) => ({
    position: offset + i,
    state: 'unmethylated' as const,
    riskContribution: 0,
    reversible: true,
    yearsInState: 0,
    locked: false,
  }))
}

export function getDriverLabel(driver: string): string {
  const labels: Record<string, string> = {
    stress: 'Stress',
    airPollution: 'Air Pollution',
    diet: 'Diet',
    smoking: 'Smoking',
    exercise: 'Exercise',
    sleep: 'Sleep',
    age: 'Age',
  }
  return labels[driver] || driver
}
