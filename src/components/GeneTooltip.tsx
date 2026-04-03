import { motion, AnimatePresence } from 'framer-motion'
import type { GeneRegion } from '../types'
import { getDriverLabel } from '../lib/geneRegions'

interface GeneTooltipProps {
  region: GeneRegion | null
  x: number
  y: number
  visible: boolean
}

export default function GeneTooltip({ region, x, y, visible }: GeneTooltipProps) {
  if (!region) return null

  const methylated = region.sites.filter(s => s.state !== 'unmethylated').length
  const methylPercent = Math.round((methylated / region.sites.length) * 100)
  const lockedCount = region.sites.filter(s => s.locked).length
  const reversibleCount = region.sites.filter(s => s.reversible && s.state !== 'unmethylated').length

  const riskLevel = methylPercent < 25 ? 'Low' : methylPercent < 50 ? 'Moderate' : methylPercent < 75 ? 'High' : 'Critical'
  const riskColor = methylPercent < 25 ? '#8BAA7F' : methylPercent < 50 ? '#D4A76A' : methylPercent < 75 ? '#E8985A' : '#E06B5E'

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed z-50 pointer-events-none"
          style={{ left: x - 160, top: y - 10, transform: 'translateY(-100%)' }}
        >
          <div className="overlay-card w-[320px]">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-warm-brown)]">
                  {region.name}
                </h3>
                <p className="text-xs text-[var(--color-warm-brown-light)]">{region.fullName}</p>
              </div>
              <div
                className="px-2.5 py-1 rounded-full text-xs font-semibold text-white"
                style={{ background: riskColor }}
              >
                {riskLevel}
              </div>
            </div>

            <p className="text-sm text-[var(--color-warm-brown)] opacity-80 mb-3 leading-relaxed">
              {region.description}
            </p>

            {/* Methylation bar */}
            <div className="mb-3">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[var(--color-warm-brown-light)]">Methylation</span>
                <span className="font-semibold" style={{ color: riskColor }}>{methylPercent}%</span>
              </div>
              <div className="h-2 bg-[var(--color-cream-dark)] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${methylPercent}%` }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(90deg, #D4A76A, ${riskColor})` }}
                />
              </div>
            </div>

            {/* Risk tags */}
            <div className="mb-3">
              <p className="text-xs text-[var(--color-warm-brown-light)] mb-1.5">Risk factors:</p>
              <div className="flex flex-wrap gap-1.5">
                {region.diseases.map(d => (
                  <span key={d} className="text-xs px-2 py-0.5 rounded-full bg-[var(--color-cream-dark)] text-[var(--color-warm-brown)]">
                    {d}
                  </span>
                ))}
              </div>
            </div>

            {/* Drivers */}
            <div className="mb-3">
              <p className="text-xs text-[var(--color-warm-brown-light)] mb-1.5">Driven by:</p>
              <div className="flex flex-wrap gap-1.5">
                {region.drivers.map(d => (
                  <span key={d} className="text-xs px-2 py-0.5 rounded-full text-white" style={{ background: region.color, opacity: 0.8 }}>
                    {getDriverLabel(d)}
                  </span>
                ))}
              </div>
            </div>

            {/* Reversibility */}
            <div className="flex items-center justify-between text-xs pt-2 border-t border-[var(--color-cream-dark)]">
              <span className="text-[var(--color-warm-brown-light)]">
                Reversible: <span className="font-semibold text-[var(--color-sage)]">{reversibleCount}</span> marks
              </span>
              <span className="text-[var(--color-warm-brown-light)]">
                Locked: <span className="font-semibold text-[var(--color-coral)]">{lockedCount}</span> marks
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
