import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import type { UserProfile, SimulationResult } from '../types'
import { runSimulation } from '../lib/methylationEngine'
import DNAStrand from '../components/DNAStrand'
import BiologicalAgeCounter from '../components/BiologicalAgeCounter'
import { StressIcon, DietIcon, ExerciseIcon, SleepIcon, SmokingIcon } from '../components/LifestyleIcons'
import { stressLabels, dietLabels, exerciseLabels, sleepLabels } from '../lib/labels'

interface LifestyleInterventionProps {
  profile: UserProfile
  result: SimulationResult
  onReSimulate: (newProfile: UserProfile) => void
  onNext: () => void
}

interface FactorTile {
  key: keyof UserProfile
  label: string
  isInverse?: boolean
  isBool?: boolean
}

export default function LifestyleIntervention({ profile, result, onReSimulate, onNext }: LifestyleInterventionProps) {
  const [modifiedProfile, setModifiedProfile] = useState<UserProfile>({ ...profile })

  const improvedResult = useMemo(() => {
    return runSimulation(modifiedProfile)
  }, [modifiedProfile])

  const currentFinalAge = result.finalBiologicalAge
  const improvedFinalAge = improvedResult.finalBiologicalAge

  const tiles: FactorTile[] = [
    { key: 'stress', label: 'Stress' },
    { key: 'diet', label: 'Diet', isInverse: true },
    { key: 'exercise', label: 'Exercise', isInverse: true },
    { key: 'sleep', label: 'Sleep', isInverse: true },
    { key: 'smoking', label: 'Smoking', isBool: true },
  ]

  const updateFactor = (key: keyof UserProfile, delta: number) => {
    setModifiedProfile(prev => {
      const val = prev[key]
      if (typeof val === 'boolean') {
        return { ...prev, [key]: !val }
      }
      return { ...prev, [key]: Math.max(0, Math.min(10, (val as number) + delta)) }
    })
  }

  const improvedLastYear = improvedResult.years[improvedResult.years.length - 1]

  // Project to age 60 estimates
  const yearsTo60Current = Math.max(0, 60 - profile.age)
  const projectedBioAge60Current = Math.round(currentFinalAge + (currentFinalAge - profile.age) * (yearsTo60Current / profile.simulationYears))
  const projectedBioAge60Improved = Math.round(improvedFinalAge + (improvedFinalAge - profile.age) * (yearsTo60Current / profile.simulationYears))

  return (
    <div className="min-h-screen px-4 py-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-bold text-[var(--color-warm-brown)] mb-3">
            What if you made a change?
          </h1>
          <p className="text-[var(--color-warm-brown-light)] text-lg">
            Adjust your lifestyle factors and watch your DNA respond in real-time.
          </p>
        </motion.div>

        {/* DNA Strand showing improved state */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <DNAStrand
            regions={improvedLastYear.regions}
            height={180}
            animate={false}
            showLabels={true}
          />
        </motion.div>

        {/* Factor tiles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-10"
        >
          {tiles.map((tile) => {
            const current = tile.isBool
              ? (modifiedProfile[tile.key] as boolean)
              : (modifiedProfile[tile.key] as number)
            const original = tile.isBool
              ? (profile[tile.key] as boolean)
              : (profile[tile.key] as number)
            const changed = current !== original
            const numVal = current as number
            const labelArr = tile.key === 'stress' ? stressLabels
              : tile.key === 'diet' ? dietLabels
              : tile.key === 'exercise' ? exerciseLabels
              : sleepLabels

            // color logic
            const isGood = tile.isInverse ? numVal >= 7 : numVal <= 3
            const isMid = tile.isInverse ? numVal >= 4 : numVal <= 6
            const accentColor = !tile.isBool
              ? (isGood ? 'var(--color-sage)' : isMid ? 'var(--color-gold)' : 'var(--color-coral)')
              : (current ? 'var(--color-coral)' : 'var(--color-sage)')

            return (
              <motion.div
                key={tile.key as string}
                layout
                className="warm-card text-center p-4 relative overflow-hidden"
                style={{
                  borderColor: changed ? 'var(--color-amber)' : 'transparent',
                  borderWidth: '2px',
                }}
                whileHover={{ y: -3, boxShadow: '0 12px 40px rgba(232,152,90,0.15)' }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                {/* 3D Icon */}
                <div className="flex justify-center mb-2">
                  {tile.key === 'stress' && <StressIcon value={numVal} />}
                  {tile.key === 'diet' && <DietIcon value={numVal} />}
                  {tile.key === 'exercise' && <ExerciseIcon value={numVal} />}
                  {tile.key === 'sleep' && <SleepIcon value={numVal} />}
                  {tile.key === 'smoking' && <SmokingIcon active={current as boolean} />}
                </div>

                <p className="text-xs font-semibold text-[var(--color-warm-brown)] mb-1 tracking-wide uppercase opacity-60">
                  {tile.label}
                </p>

                {tile.isBool ? (
                  <button
                    onClick={() => updateFactor(tile.key, 0)}
                    className="text-sm font-bold px-5 py-1.5 rounded-full transition-all duration-300"
                    style={{
                      background: (current as boolean) ? 'rgba(224,107,94,0.15)' : 'rgba(139,170,127,0.15)',
                      color: accentColor,
                    }}
                  >
                    {(current as boolean) ? 'Smoker' : 'Non-smoker'}
                  </button>
                ) : (
                  <>
                    <div className="flex items-center justify-center gap-2 mb-1.5">
                      <button
                        onClick={() => updateFactor(tile.key, tile.isInverse ? 1 : -1)}
                        className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-200 hover:scale-110 active:scale-95"
                        style={{ background: 'rgba(139,170,127,0.15)', color: 'var(--color-sage)' }}
                      >
                        {tile.isInverse ? '+' : '−'}
                      </button>
                      <div className="text-center min-w-[2rem]">
                        <span className="text-2xl font-bold text-[var(--color-warm-brown)]">
                          {numVal}
                        </span>
                        <span className="text-[10px] text-[var(--color-warm-brown-light)] opacity-50">/10</span>
                      </div>
                      <button
                        onClick={() => updateFactor(tile.key, tile.isInverse ? -1 : 1)}
                        className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-200 hover:scale-110 active:scale-95"
                        style={{ background: 'rgba(224,107,94,0.15)', color: 'var(--color-coral)' }}
                      >
                        {tile.isInverse ? '−' : '+'}
                      </button>
                    </div>
                    {/* Label description */}
                    <div className="mt-1 px-1">
                      <p className="text-[11px] font-semibold leading-tight" style={{ color: accentColor }}>
                        {labelArr[numVal][0]}
                      </p>
                      <p className="text-[10px] text-[var(--color-warm-brown-light)] opacity-55 leading-tight mt-0.5">
                        {labelArr[numVal][1]}
                      </p>
                    </div>
                  </>
                )}

                {changed && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center"
                    style={{ background: 'var(--color-amber)' }}
                  >
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <path d="M1 4 L3 6 L7 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </motion.div>

        {/* Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid md:grid-cols-2 gap-6 mb-10"
        >
          {/* Current path */}
          <div className="warm-card text-center py-8" style={{ background: 'rgba(224,107,94,0.04)' }}>
            <p className="text-sm text-[var(--color-warm-brown-light)] mb-2">Current path</p>
            <BiologicalAgeCounter
              value={currentFinalAge}
              chronologicalAge={result.finalChronologicalAge}
              label={`Biological age after ${profile.simulationYears} years`}
              size="lg"
            />
            <p className="text-xs text-[var(--color-warm-brown-light)] mt-4 opacity-70">
              Projected bio age at 60: <strong className="text-[var(--color-coral)]">{projectedBioAge60Current}</strong>
            </p>
          </div>

          {/* Optimized path */}
          <div className="warm-card text-center py-8" style={{ background: 'rgba(139,170,127,0.04)', borderColor: 'rgba(139,170,127,0.3)', borderWidth: '2px' }}>
            <p className="text-sm text-[var(--color-warm-brown-light)] mb-2">Optimized lifestyle</p>
            <BiologicalAgeCounter
              value={improvedFinalAge}
              chronologicalAge={improvedResult.finalChronologicalAge}
              label={`Biological age after ${profile.simulationYears} years`}
              size="lg"
            />
            <p className="text-xs text-[var(--color-warm-brown-light)] mt-4 opacity-70">
              Projected bio age at 60: <strong className="text-[var(--color-sage)]">{projectedBioAge60Improved}</strong>
            </p>
          </div>
        </motion.div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.button
            onClick={() => onReSimulate(modifiedProfile)}
            className="btn-warm text-base px-10 py-4"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Apply Changes & Re-Simulate
          </motion.button>
          <motion.button
            onClick={onNext}
            className="text-base px-10 py-4 rounded-full font-semibold text-[var(--color-warm-brown-light)] border-2 border-[var(--color-cream-dark)] hover:border-[var(--color-amber)] transition-all"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Continue to Inheritance
            <svg className="inline-block ml-2" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.button>
        </div>
      </div>
    </div>
  )
}
