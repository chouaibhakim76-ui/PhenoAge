import { motion } from 'framer-motion'
import type { SimulationResult, UserProfile } from '../types'
import RiskCard from '../components/RiskCard'
import BiologicalAgeCounter from '../components/BiologicalAgeCounter'
import { getDriverLabel } from '../lib/geneRegions'

interface RiskBreakdownProps {
  result: SimulationResult
  profile: UserProfile
  onNext: () => void
}

export default function RiskBreakdown({ result, profile, onNext }: RiskBreakdownProps) {
  const ageDiff = Math.round(result.finalBiologicalAge - result.finalChronologicalAge)
  const sortedRisks = [...result.regionRisks].sort((a, b) => b.risk - a.risk)
  const finalRegions = result.years[result.years.length - 1].regions

  const getTopFactor = (regionId: string): string => {
    const region = finalRegions.find(r => r.id === regionId)
    if (!region) return 'Unknown'
    const factors: Record<string, number> = {}
    for (const d of region.drivers) {
      switch (d) {
        case 'stress': factors[d] = profile.stress; break
        case 'airPollution': factors[d] = profile.airPollution; break
        case 'diet': factors[d] = 10 - profile.diet; break
        case 'smoking': factors[d] = profile.smoking ? 9 : 0; break
        case 'exercise': factors[d] = 10 - profile.exercise; break
        case 'sleep': factors[d] = 10 - profile.sleep; break
        case 'age': factors[d] = Math.min(10, (profile.age - 20) / 6); break
      }
    }
    const topDriver = Object.entries(factors).sort((a, b) => b[1] - a[1])[0]
    return topDriver ? getDriverLabel(topDriver[0]) : 'Combined'
  }

  const getReversiblePotential = (regionId: string): string => {
    const region = finalRegions.find(r => r.id === regionId)
    if (!region) return 'Low'
    const locked = region.sites.filter(s => s.locked).length
    const ratio = locked / region.sites.length
    if (ratio > 0.5) return 'Low'
    if (ratio > 0.2) return 'Moderate'
    return 'High'
  }

  return (
    <div className="min-h-screen px-4 py-20">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-bold text-[var(--color-warm-brown)] mb-4">
            Here's what we found.
          </h1>

          <div className="flex items-center justify-center gap-2 mb-4">
            <BiologicalAgeCounter
              value={result.finalBiologicalAge}
              chronologicalAge={result.finalChronologicalAge}
              label="Your Biological Age"
              size="lg"
            />
          </div>

          <p className="text-lg text-[var(--color-warm-brown-light)] max-w-xl mx-auto">
            {ageDiff > 0 ? (
              <>Your biological age is <span className="font-semibold text-[var(--color-coral)]">{Math.abs(ageDiff)} years older</span> than your chronological age.</>
            ) : ageDiff < 0 ? (
              <>Your biological age is <span className="font-semibold text-[var(--color-sage)]">{Math.abs(ageDiff)} years younger</span> than your chronological age.</>
            ) : (
              <>Your biological age matches your chronological age.</>
            )}
          </p>
        </motion.div>

        {/* Risk cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {sortedRisks.map((risk, i) => {
            const region = finalRegions.find(r => r.id === risk.regionId)
            return (
              <RiskCard
                key={risk.regionId}
                name={region?.riskDescription || risk.regionId}
                geneName={risk.regionId}
                risk={risk.risk}
                methylation={risk.methylationPercent}
                topFactor={getTopFactor(risk.regionId)}
                reversiblePotential={getReversiblePotential(risk.regionId)}
                color={region?.color || '#E8985A'}
                index={i}
              />
            )
          })}
        </div>

        {/* Summary paragraph */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="warm-card max-w-3xl mx-auto mb-12"
        >
          <p className="text-[var(--color-warm-brown)] leading-relaxed text-base italic">
            "{result.summary}"
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="text-center"
        >
          <motion.button
            onClick={onNext}
            className="btn-warm text-lg px-12 py-5"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            What if I changed my lifestyle?
            <svg className="inline-block ml-2" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}
