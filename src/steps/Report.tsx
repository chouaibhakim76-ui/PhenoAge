import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { SimulationResult, UserProfile } from '../types'
import { downloadReport } from '../lib/reportGenerator'
import BiologicalAgeCounter from '../components/BiologicalAgeCounter'

interface ReportProps {
  result: SimulationResult
  profile: UserProfile
  onReset: () => void
}

export default function Report({ result, profile, onReset }: ReportProps) {
  const [scienceOpen, setScienceOpen] = useState(false)

  const finalRegions = result.years[result.years.length - 1].regions
  const reversibleCount = finalRegions.flatMap(r => r.sites).filter(s => s.reversible && s.state !== 'unmethylated').length
  const permanentCount = finalRegions.flatMap(r => r.sites).filter(s => s.locked).length
  const topRisks = [...result.regionRisks].sort((a, b) => b.risk - a.risk).slice(0, 3)

  return (
    <div className="min-h-screen px-4 py-20">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <svg width="48" height="48" viewBox="0 0 56 56" className="mx-auto mb-4">
            <circle cx="28" cy="28" r="26" stroke="#E8985A" strokeWidth="1.5" fill="none" opacity="0.4" />
            <path d="M14 28 Q21 18, 28 28 Q35 38, 42 28" stroke="#E06B5E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M14 28 Q21 38, 28 28 Q35 18, 42 28" stroke="#D4A76A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </svg>
          <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-bold text-[var(--color-warm-brown)] mb-2">
            Your EpiGenome Report
          </h1>
          <p className="text-[var(--color-warm-brown-light)]">
            {profile.simulationYears}-year simulation based on your lifestyle inputs
          </p>
        </motion.div>

        {/* Summary card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="warm-card mb-6"
        >
          <div className="grid grid-cols-3 gap-6 mb-6">
            <div className="text-center">
              <p className="text-xs text-[var(--color-warm-brown-light)] mb-1">Chronological</p>
              <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--color-warm-brown)]">
                {result.finalChronologicalAge}
              </p>
            </div>
            <BiologicalAgeCounter
              value={result.finalBiologicalAge}
              chronologicalAge={result.finalChronologicalAge}
              label="Biological"
              size="sm"
            />
            <div className="text-center">
              <p className="text-xs text-[var(--color-warm-brown-light)] mb-1">Overall Risk</p>
              <p className="font-[family-name:var(--font-display)] text-2xl font-bold" style={{
                color: result.overallRisk < 20 ? 'var(--color-sage)' : result.overallRisk < 40 ? 'var(--color-amber)' : 'var(--color-coral)',
              }}>
                {result.overallRisk}%
              </p>
            </div>
          </div>

          <div className="border-t border-[var(--color-cream-dark)] pt-4">
            <p className="text-sm text-[var(--color-warm-brown)] leading-relaxed italic">
              "{result.summary}"
            </p>
          </div>
        </motion.div>

        {/* Your Inputs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="warm-card mb-6"
        >
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-warm-brown)] mb-4">
            Your Inputs
          </h2>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex justify-between"><span className="text-[var(--color-warm-brown-light)]">Age</span><span className="font-semibold">{profile.age}</span></div>
            <div className="flex justify-between"><span className="text-[var(--color-warm-brown-light)]">Stress</span><span className="font-semibold">{profile.stress}/10</span></div>
            <div className="flex justify-between"><span className="text-[var(--color-warm-brown-light)]">Diet</span><span className="font-semibold">{profile.diet}/10</span></div>
            <div className="flex justify-between"><span className="text-[var(--color-warm-brown-light)]">Exercise</span><span className="font-semibold">{profile.exercise}/10</span></div>
            <div className="flex justify-between"><span className="text-[var(--color-warm-brown-light)]">Sleep</span><span className="font-semibold">{profile.sleep}/10</span></div>
            <div className="flex justify-between"><span className="text-[var(--color-warm-brown-light)]">Smoking</span><span className="font-semibold">{profile.smoking ? 'Yes' : 'No'}</span></div>
          </div>
        </motion.div>

        {/* Top Risk Regions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="warm-card mb-6"
        >
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-warm-brown)] mb-4">
            Top 3 Risk Regions
          </h2>
          <div className="space-y-3">
            {topRisks.map((risk, i) => {
              const region = finalRegions.find(r => r.id === risk.regionId)
              return (
                <div key={risk.regionId} className="flex items-center gap-4">
                  <span className="text-lg font-bold text-[var(--color-warm-brown-light)] opacity-40 w-6">{i + 1}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-sm text-[var(--color-warm-brown)]">{risk.regionId} — {region?.riskDescription}</span>
                      <span className="text-sm font-bold" style={{ color: region?.color }}>{risk.risk}%</span>
                    </div>
                    <div className="h-1.5 bg-[var(--color-cream-dark)] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${risk.risk}%` }}
                        transition={{ duration: 0.8, delay: 0.5 + i * 0.1 }}
                        className="h-full rounded-full"
                        style={{ background: region?.color || 'var(--color-amber)' }}
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="warm-card mb-6"
        >
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-warm-brown)] mb-4">
            Recommendations
          </h2>
          <div className="space-y-3">
            {result.recommendations.map((rec, i) => (
              <div key={i} className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-[var(--color-sage)] bg-opacity-15 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-[var(--color-sage)]">{i + 1}</span>
                </div>
                <p className="text-sm text-[var(--color-warm-brown)] leading-relaxed">{rec}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Methylation marks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="warm-card mb-8"
        >
          <div className="flex items-center justify-around text-center">
            <div>
              <p className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--color-sage)]">{reversibleCount}</p>
              <p className="text-xs text-[var(--color-warm-brown-light)]">Reversible marks</p>
            </div>
            <div className="w-px h-12 bg-[var(--color-cream-dark)]" />
            <div>
              <p className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--color-coral)]">{permanentCount}</p>
              <p className="text-xs text-[var(--color-warm-brown-light)]">Permanent (locked)</p>
            </div>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-10"
        >
          <motion.button
            onClick={() => downloadReport(profile, result)}
            className="btn-warm px-10 py-4"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Download Report
          </motion.button>
          <motion.button
            onClick={() => setScienceOpen(!scienceOpen)}
            className="px-10 py-4 rounded-full font-semibold text-[var(--color-warm-brown-light)] border-2 border-[var(--color-cream-dark)] hover:border-[var(--color-amber)] transition-all"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            {scienceOpen ? 'Hide the Science' : 'Learn the Science'}
          </motion.button>
        </motion.div>

        {/* Science accordion */}
        <AnimatePresence>
          {scienceOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
              className="overflow-hidden"
            >
              <div className="warm-card mb-10">
                <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--color-warm-brown)] mb-4">
                  The Science Behind EpiGenome
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--color-amber)] mb-2">Methodology</h3>
                    <p className="text-sm text-[var(--color-warm-brown)] leading-relaxed opacity-80">
                      EpiGenome uses a discrete-time Markov chain model to simulate DNA methylation changes.
                      Each CpG site in the 6 gene regions transitions between three states (unmethylated, partially
                      methylated, fully methylated) based on transition probabilities modified by user-input
                      environmental factors. The biological age calculation uses an Horvath-inspired methylation
                      clock that weighs cumulative methylation burden against age-expected levels.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-[var(--color-amber)] mb-2">Markov Chain Model</h3>
                    <p className="text-sm text-[var(--color-warm-brown)] leading-relaxed opacity-80">
                      The base transition matrix is modulated by two opposing forces: environmental pressure
                      (driving methylation forward) and lifestyle protection (supporting de-methylation). After 10
                      continuous years in the fully methylated state, CpG sites become "locked" — reflecting
                      the biological reality that long-standing methylation patterns become self-reinforcing
                      through structural chromatin changes.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-[var(--color-amber)] mb-2">Gene Region Sources</h3>
                    <p className="text-sm text-[var(--color-warm-brown)] leading-relaxed opacity-80">
                      The six gene regions (BRCA1, FOXO3, NR3C1, PPARγ, BDNF, IL-6) were selected based on
                      their well-documented associations with environmentally-driven methylation changes in
                      peer-reviewed literature. The environmental factor weightings are simplified representations
                      of published dose-response relationships.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-[var(--color-amber)] mb-2">Academic Citations</h3>
                    <ul className="space-y-2 text-xs text-[var(--color-warm-brown)] opacity-70 leading-relaxed">
                      <li>1. Feinberg, A.P. (2018). The Key Role of Epigenetics in Human Disease Prevention and Mitigation. <em>NEJM</em>, 378, 1323–1334.</li>
                      <li>2. Pembrey, M.E. et al. (2006). Sex-specific, male-line transgenerational responses in humans. <em>European Journal of Human Genetics</em>, 14, 159–166.</li>
                      <li>3. Baccarelli, A. & Bollati, V. (2009). Epigenetics and environmental chemicals. <em>Current Opinion in Pediatrics</em>, 21, 243–251.</li>
                      <li>4. Hannum, G. et al. (2013). Genome-wide Methylation Profiles Reveal Quantitative Views of Human Aging Rates. <em>Molecular Cell</em>, 49, 359–367.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Start Over */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center"
        >
          <button
            onClick={onReset}
            className="text-sm text-[var(--color-warm-brown-light)] hover:text-[var(--color-amber)] transition-colors underline underline-offset-4"
          >
            Start a new simulation
          </button>
          <p className="text-xs text-[var(--color-warm-brown-light)] opacity-40 mt-6">
            Built by Hakim Chouaib — Health Informatics Research
          </p>
        </motion.div>
      </div>
    </div>
  )
}
