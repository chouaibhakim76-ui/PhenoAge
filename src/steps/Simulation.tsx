import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { UserProfile, SimulationResult, GeneRegion } from '../types'
import { runSimulation } from '../lib/methylationEngine'
import DNAStrand from '../components/DNAStrand'
import GeneTooltip from '../components/GeneTooltip'
import BiologicalAgeCounter from '../components/BiologicalAgeCounter'

interface SimulationProps {
  profile: UserProfile
  onComplete: (result: SimulationResult) => void
  onViewRisks: () => void
  onIntervene: () => void
}

export default function Simulation({ profile, onComplete, onViewRisks, onIntervene }: SimulationProps) {
  const [result, setResult] = useState<SimulationResult | null>(null)
  const [currentYearIndex, setCurrentYearIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [done, setDone] = useState(false)
  const [tooltipRegion, setTooltipRegion] = useState<GeneRegion | null>(null)
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 })
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Run simulation once
  useEffect(() => {
    const sim = runSimulation(profile)
    setResult(sim)
    onComplete(sim)
  }, [profile, onComplete])

  // Playback timer
  useEffect(() => {
    if (!result || !playing || done) return

    timerRef.current = setInterval(() => {
      setCurrentYearIndex(prev => {
        const next = prev + 1
        if (next >= result.years.length) {
          setDone(true)
          setPlaying(false)
          return prev
        }
        return next
      })
    }, 400)

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [result, playing, done])

  const togglePlay = useCallback(() => {
    if (done) {
      setCurrentYearIndex(0)
      setDone(false)
      setPlaying(true)
    } else {
      setPlaying(p => !p)
    }
  }, [done])

  const handleRegionHover = useCallback((regionId: string | null, x: number, y: number) => {
    if (!regionId || !result) {
      setTooltipRegion(null)
      return
    }
    const region = currentYear?.regions.find(r => r.id === regionId) || null
    setTooltipRegion(region)
    setTooltipPos({ x, y })
  }, [result, currentYearIndex]) // eslint-disable-line

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 rounded-full border-3 border-[var(--color-cream-dark)] border-t-[var(--color-amber)]"
        />
      </div>
    )
  }

  const currentYear = result.years[currentYearIndex]
  const overallRisk = currentYear.overallRisk

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden pt-20 pb-8 px-4">
      {/* Background gradient */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{
          background: `radial-gradient(ellipse at 50% 30%, rgba(232,152,90,${0.03 + overallRisk * 0.001}) 0%, transparent 60%)`
        }} />
      </div>

      {/* Top stats bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-5xl mx-auto w-full mb-8"
      >
        <div className="warm-card flex flex-wrap items-center justify-between gap-6 py-4 px-8">
          {/* Chronological Age */}
          <div className="text-center">
            <p className="text-xs font-medium text-[var(--color-warm-brown-light)] mb-1">Chronological Age</p>
            <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--color-warm-brown)]">
              {currentYear.chronologicalAge}
            </p>
          </div>

          {/* Biological Age */}
          <BiologicalAgeCounter
            value={currentYear.biologicalAge}
            chronologicalAge={currentYear.chronologicalAge}
            size="sm"
          />

          {/* Overall Risk */}
          <div className="text-center">
            <p className="text-xs font-medium text-[var(--color-warm-brown-light)] mb-1">Overall Risk</p>
            <div className="relative w-14 h-14 mx-auto">
              <svg viewBox="0 0 56 56" className="-rotate-90">
                <circle cx="28" cy="28" r="22" fill="none" stroke="var(--color-cream-dark)" strokeWidth="3" />
                <circle
                  cx="28" cy="28" r="22" fill="none"
                  stroke={overallRisk < 20 ? 'var(--color-sage)' : overallRisk < 40 ? 'var(--color-amber)' : 'var(--color-coral)'}
                  strokeWidth="3" strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 22}`}
                  strokeDashoffset={`${2 * Math.PI * 22 * (1 - overallRisk / 100)}`}
                  style={{ transition: 'stroke-dashoffset 0.4s ease' }}
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-[var(--color-warm-brown)]">
                {Math.round(overallRisk)}%
              </span>
            </div>
          </div>

          {/* Year counter */}
          <div className="text-center">
            <p className="text-xs font-medium text-[var(--color-warm-brown-light)] mb-1">Years Simulated</p>
            <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--color-warm-brown)]">
              {currentYear.year}<span className="text-base font-normal text-[var(--color-warm-brown-light)]">/{profile.simulationYears}</span>
            </p>
          </div>

          {/* Play/Pause */}
          <button
            onClick={togglePlay}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
            style={{ background: 'linear-gradient(135deg, var(--color-amber), var(--color-coral))' }}
          >
            {playing ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                <polygon points={done ? "6,4 20,12 6,20" : "6,4 20,12 6,20"} />
              </svg>
            )}
          </button>
        </div>
      </motion.div>

      {/* DNA Strand - centerpiece */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0.6 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
        className="relative z-10 max-w-6xl mx-auto w-full flex-1 flex items-center"
      >
        <DNAStrand
          regions={currentYear.regions}
          height={220}
          animate={!done}
          showLabels={true}
          highlightRegion={tooltipRegion?.id || null}
          onRegionHover={handleRegionHover}
        />
      </motion.div>

      {/* Gene Tooltip */}
      <GeneTooltip
        region={tooltipRegion}
        x={tooltipPos.x}
        y={tooltipPos.y}
        visible={!!tooltipRegion}
      />

      {/* Year progress bar */}
      <div className="relative z-10 max-w-5xl mx-auto w-full mt-8">
        <div className="h-1.5 bg-[var(--color-cream-dark)] rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              background: 'linear-gradient(90deg, var(--color-sage), var(--color-amber), var(--color-coral))',
              width: `${(currentYearIndex / (result.years.length - 1)) * 100}%`,
              transition: 'width 0.3s ease',
            }}
          />
        </div>
      </div>

      {/* Completion action cards */}
      <AnimatePresence>
        {done && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
            className="relative z-10 max-w-4xl mx-auto w-full mt-8"
          >
            <div className="grid md:grid-cols-3 gap-5">

              {/* Card 1 — Risk Breakdown */}
              <motion.button
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.55, ease: [0.16, 1, 0.3, 1] as const }}
                onClick={onViewRisks}
                className="action-card group"
                style={{ background: 'linear-gradient(145deg, #FFFCF8 0%, #FFF4EC 100%)' }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.97 }}
              >
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                     style={{ background: 'radial-gradient(ellipse at 30% 20%, rgba(232,152,90,0.07) 0%, transparent 70%)' }} />
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                     style={{ background: 'linear-gradient(135deg, rgba(232,152,90,0.14), rgba(224,107,94,0.08))' }}>
                  <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
                    <defs>
                      <linearGradient id="bars-g" x1="0%" y1="100%" x2="0%" y2="0%">
                        <stop offset="0%" stopColor="#E8985A"/>
                        <stop offset="100%" stopColor="#E06B5E"/>
                      </linearGradient>
                    </defs>
                    <rect x="2" y="22" width="6" height="10" rx="2" fill="url(#bars-g)" opacity="0.4"/>
                    <rect x="10" y="14" width="6" height="18" rx="2" fill="url(#bars-g)" opacity="0.62"/>
                    <rect x="18" y="6" width="6" height="26" rx="2" fill="url(#bars-g)"/>
                    <rect x="26" y="17" width="6" height="15" rx="2" fill="url(#bars-g)" opacity="0.52"/>
                    <path d="M5 20 L13 12 L21 4.5 L29 15" stroke="#E06B5E" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeDasharray="2.5 2" opacity="0.55"/>
                    <circle cx="21" cy="4.5" r="2.5" fill="#E06B5E"/>
                    <circle cx="21" cy="4.5" r="5.5" fill="rgba(224,107,94,0.18)"/>
                  </svg>
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-[17px] font-bold text-[var(--color-warm-brown)] mb-1.5 leading-snug">
                  See Your Risk Breakdown
                </h3>
                <p className="text-[12px] text-[var(--color-warm-brown-light)] mb-5 leading-relaxed opacity-80">
                  Which genes methylated most — and why
                </p>
                <div className="flex items-center gap-2 text-[13px] font-semibold" style={{ color: 'var(--color-amber)' }}>
                  Explore Risks
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                       className="transition-transform duration-200 group-hover:translate-x-1">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
              </motion.button>

              {/* Card 2 — Healthier Lifestyle */}
              <motion.button
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.43, duration: 0.55, ease: [0.16, 1, 0.3, 1] as const }}
                onClick={onIntervene}
                className="action-card group"
                style={{ background: 'linear-gradient(145deg, #F8FDF5 0%, #EBF5E8 100%)' }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.97 }}
              >
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                     style={{ background: 'radial-gradient(ellipse at 30% 20%, rgba(139,170,127,0.09) 0%, transparent 70%)' }} />
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                     style={{ background: 'linear-gradient(135deg, rgba(139,170,127,0.18), rgba(139,170,127,0.07))' }}>
                  <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
                    <defs>
                      <linearGradient id="plant-g" x1="0%" y1="100%" x2="0%" y2="0%">
                        <stop offset="0%" stopColor="#8BAA7F"/>
                        <stop offset="100%" stopColor="#A8C49C"/>
                      </linearGradient>
                    </defs>
                    <path d="M18 32 L18 16" stroke="url(#plant-g)" strokeWidth="2.5" strokeLinecap="round"/>
                    <path d="M18 23 C14 21 9 17 11 11 C13 9 18 13 18 19" fill="#8BAA7F" opacity="0.85"/>
                    <path d="M18 19 C22 17 27 13 25 7 C23 5 18 9 18 15" fill="#A8C49C"/>
                    <circle cx="18" cy="8" r="4.5" fill="url(#plant-g)"/>
                    <circle cx="18" cy="8" r="8" fill="rgba(139,170,127,0.15)"/>
                    <path d="M10 32 Q18 28 26 32" stroke="#8BAA7F" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.4"/>
                  </svg>
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-[17px] font-bold text-[var(--color-warm-brown)] mb-1.5 leading-snug">
                  Try a Healthier Lifestyle
                </h3>
                <p className="text-[12px] text-[var(--color-warm-brown-light)] mb-5 leading-relaxed opacity-80">
                  Watch epigenetic damage reverse in real time
                </p>
                <div className="flex items-center gap-2 text-[13px] font-semibold" style={{ color: 'var(--color-sage)' }}>
                  Change Lifestyle
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                       className="transition-transform duration-200 group-hover:translate-x-1">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
              </motion.button>

              {/* Card 3 — What Does This Mean */}
              <motion.button
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.56, duration: 0.55, ease: [0.16, 1, 0.3, 1] as const }}
                onClick={onViewRisks}
                className="action-card group"
                style={{ background: 'linear-gradient(145deg, #FDF8FF 0%, #F3ECFC 100%)' }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.97 }}
              >
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                     style={{ background: 'radial-gradient(ellipse at 30% 20%, rgba(192,120,152,0.08) 0%, transparent 70%)' }} />
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                     style={{ background: 'linear-gradient(135deg, rgba(192,120,152,0.16), rgba(192,120,152,0.07))' }}>
                  <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
                    <defs>
                      <linearGradient id="helix-g" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#E06B5E"/>
                        <stop offset="100%" stopColor="#C07898"/>
                      </linearGradient>
                    </defs>
                    <path d="M8 4 Q13 10 18 18 Q23 26 28 32" stroke="url(#helix-g)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                    <path d="M28 4 Q23 10 18 18 Q13 26 8 32" stroke="#E8985A" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                    <line x1="13" y1="9" x2="23" y2="9" stroke="rgba(192,120,152,0.5)" strokeWidth="1.5" strokeLinecap="round"/>
                    <line x1="10.5" y1="15.5" x2="25.5" y2="15.5" stroke="rgba(192,120,152,0.4)" strokeWidth="1.5" strokeLinecap="round"/>
                    <line x1="10.5" y1="20.5" x2="25.5" y2="20.5" stroke="rgba(192,120,152,0.4)" strokeWidth="1.5" strokeLinecap="round"/>
                    <line x1="13" y1="27" x2="23" y2="27" stroke="rgba(192,120,152,0.5)" strokeWidth="1.5" strokeLinecap="round"/>
                    <circle cx="18" cy="18" r="3.5" fill="url(#helix-g)"/>
                    <circle cx="18" cy="18" r="6.5" fill="rgba(224,107,94,0.14)"/>
                  </svg>
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-[17px] font-bold text-[var(--color-warm-brown)] mb-1.5 leading-snug">
                  What Does This Mean?
                </h3>
                <p className="text-[12px] text-[var(--color-warm-brown-light)] mb-5 leading-relaxed opacity-80">
                  Understand your genetic risk factors in depth
                </p>
                <div className="flex items-center gap-2 text-[13px] font-semibold" style={{ color: 'var(--color-rose)' }}>
                  Deep Dive
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                       className="transition-transform duration-200 group-hover:translate-x-1">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
              </motion.button>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
