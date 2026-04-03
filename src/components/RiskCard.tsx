import { motion } from 'framer-motion'

interface RiskCardProps {
  name: string
  geneName: string
  risk: number
  methylation: number
  topFactor: string
  reversiblePotential: string
  color: string
  index: number
}

export default function RiskCard({ name, geneName, risk, methylation, topFactor, reversiblePotential, color, index }: RiskCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] as const }}
      className="warm-card relative overflow-hidden group"
    >
      {/* Liquid fill background */}
      <div
        className="absolute inset-0 rounded-3xl opacity-[0.07] transition-opacity duration-500 group-hover:opacity-[0.12]"
        style={{
          background: `linear-gradient(180deg, transparent ${100 - risk}%, ${color} 100%)`,
        }}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--color-warm-brown)]">
              {name}
            </h3>
            <p className="text-xs text-[var(--color-warm-brown-light)] mt-0.5">{geneName} region</p>
          </div>

          {/* Risk circle */}
          <div className="relative w-14 h-14">
            <svg viewBox="0 0 56 56" className="w-full h-full -rotate-90">
              <circle cx="28" cy="28" r="22" fill="none" stroke="#F3EDE3" strokeWidth="4" />
              <motion.circle
                cx="28"
                cy="28"
                r="22"
                fill="none"
                stroke={color}
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 22}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 22 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 22 * (1 - risk / 100) }}
                transition={{ duration: 1.2, delay: index * 0.1 + 0.3, ease: 'easeOut' }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-bold" style={{ color }}>{Math.round(risk)}%</span>
            </div>
          </div>
        </div>

        {/* Methylation bar */}
        <div className="mb-4">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-[var(--color-warm-brown-light)]">Methylation</span>
            <span className="font-semibold text-[var(--color-warm-brown)]">{methylation}%</span>
          </div>
          <div className="h-2.5 bg-[var(--color-cream-dark)] rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${methylation}%` }}
              transition={{ duration: 1, delay: index * 0.1 + 0.2, ease: 'easeOut' }}
              className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, #D4A76A, ${color})` }}
            />
          </div>
        </div>

        {/* Details */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs text-[var(--color-warm-brown-light)]">Top factor:</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full text-white" style={{ background: color, opacity: 0.85 }}>
              {topFactor}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-[var(--color-warm-brown-light)]">Reversible potential:</span>
            <span className={`text-xs font-semibold ${reversiblePotential === 'High' ? 'text-[var(--color-sage)]' : reversiblePotential === 'Moderate' ? 'text-[var(--color-gold)]' : 'text-[var(--color-coral)]'}`}>
              {reversiblePotential}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
