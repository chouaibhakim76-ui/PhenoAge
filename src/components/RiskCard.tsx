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
      initial={{ opacity: 0, y: 40, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] as const }}
      whileHover={{
        y: -8,
        scale: 1.025,
        rotateX: 2,
        rotateY: -1.5,
        transition: { duration: 0.4, ease: [0.34, 1.56, 0.64, 1] },
      }}
      className="relative overflow-hidden group"
      style={{
        borderRadius: 28,
        transformStyle: 'preserve-3d',
        background: 'linear-gradient(150deg, rgba(255,255,255,0.97) 0%, rgba(255,252,248,0.93) 100%)',
        border: `1px solid rgba(${hexToRgb(color)}, 0.2)`,
        boxShadow: `
          inset 0 1px 0 rgba(255,255,255,0.95),
          inset 1px 0 0 rgba(255,255,255,0.5),
          0 4px 16px rgba(61,43,31,0.07),
          0 12px 36px rgba(61,43,31,0.06),
          0 0 0 0 ${color}00
        `,
        transition: 'box-shadow 0.4s ease',
        cursor: 'default',
        padding: 24,
      }}
      onHoverStart={e => {
        const el = e.target as HTMLElement
        const card = el.closest('[data-card]') as HTMLElement
        if (card) {
          card.style.boxShadow = `
            inset 0 1px 0 rgba(255,255,255,0.97),
            inset 1px 0 0 rgba(255,255,255,0.55),
            0 8px 30px rgba(61,43,31,0.1),
            0 30px 60px rgba(61,43,31,0.08),
            0 0 40px 5px ${color}22,
            0 0 0 1px ${color}30
          `
        }
      }}
    >
      {/* Liquid fill background */}
      <div
        className="absolute inset-0 opacity-[0.08] transition-opacity duration-500 group-hover:opacity-[0.15] pointer-events-none"
        style={{
          background: `linear-gradient(180deg, transparent ${100 - risk}%, ${color} 100%)`,
          borderRadius: 28,
        }}
      />

      {/* Top specular line */}
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none"
        style={{
          height: 2,
          background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.9) 35%, ${color}55 55%, rgba(255,255,255,0.85) 70%, transparent)`,
          borderRadius: '28px 28px 0 0',
          zIndex: 2,
        }}
      />

      {/* Color accent top-right glow */}
      <div
        className="absolute -top-8 -right-8 w-32 h-32 rounded-full pointer-events-none opacity-20 group-hover:opacity-35 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
          filter: 'blur(20px)',
        }}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--color-warm-brown)]">
              {name}
            </h3>
            <p className="text-xs text-[var(--color-warm-brown-light)] mt-0.5 font-medium tracking-wide uppercase" style={{ fontSize: '0.68rem', letterSpacing: '0.1em' }}>
              {geneName} region
            </p>
          </div>

          {/* Risk circle — 3D glowing */}
          <div className="relative w-16 h-16">
            {/* Glow halo */}
            <div
              className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                boxShadow: `0 0 20px 6px ${color}40`,
                borderRadius: '50%',
              }}
            />
            <svg viewBox="0 0 56 56" className="w-full h-full -rotate-90">
              <circle cx="28" cy="28" r="22" fill="none" stroke="rgba(61,43,31,0.08)" strokeWidth="5" />
              {/* Track shadow */}
              <circle cx="28" cy="28" r="22" fill="none" stroke={`${color}25`} strokeWidth="7" />
              <motion.circle
                cx="28"
                cy="28"
                r="22"
                fill="none"
                stroke={color}
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 22}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 22 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 22 * (1 - risk / 100) }}
                transition={{ duration: 1.4, delay: index * 0.12 + 0.3, ease: 'easeOut' }}
                style={{ filter: `drop-shadow(0 0 4px ${color}80)` }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-bold" style={{ color, textShadow: `0 0 8px ${color}60` }}>
                {Math.round(risk)}%
              </span>
            </div>
          </div>
        </div>

        {/* Methylation bar — glossy */}
        <div className="mb-4">
          <div className="flex justify-between text-xs mb-2">
            <span className="text-[var(--color-warm-brown-light)]">Methylation</span>
            <span className="font-bold text-[var(--color-warm-brown)]">{methylation}%</span>
          </div>
          <div
            className="h-3 rounded-full overflow-hidden relative"
            style={{
              background: 'rgba(61,43,31,0.07)',
              boxShadow: 'inset 0 1px 3px rgba(61,43,31,0.1), inset 0 -1px 0 rgba(255,255,255,0.5)',
            }}
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${methylation}%` }}
              transition={{ duration: 1.2, delay: index * 0.12 + 0.2, ease: 'easeOut' }}
              className="h-full rounded-full relative overflow-hidden"
              style={{
                background: `linear-gradient(90deg, #D4A76A, ${color})`,
                boxShadow: `0 1px 4px ${color}60`,
              }}
            >
              {/* Gloss */}
              <div
                className="absolute inset-x-0 top-0 h-1/2 rounded-full"
                style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.45), transparent)' }}
              />
            </motion.div>
          </div>
        </div>

        {/* Details */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2">
            <span className="text-xs text-[var(--color-warm-brown-light)]">Top factor:</span>
            <span
              className="text-xs font-semibold px-2.5 py-0.5 rounded-full text-white"
              style={{
                background: `linear-gradient(135deg, ${color}dd, ${color})`,
                boxShadow: `0 2px 8px ${color}40, inset 0 1px 0 rgba(255,255,255,0.25)`,
              }}
            >
              {topFactor}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-[var(--color-warm-brown-light)]">Reversible potential:</span>
            <span className={`text-xs font-bold ${reversiblePotential === 'High' ? 'text-[var(--color-sage)]' : reversiblePotential === 'Moderate' ? 'text-[var(--color-gold)]' : 'text-[var(--color-coral)]'}`}
              style={{
                textShadow: reversiblePotential === 'High'
                  ? '0 0 8px rgba(139,170,127,0.4)'
                  : reversiblePotential === 'Moderate'
                  ? '0 0 8px rgba(212,167,106,0.4)'
                  : '0 0 8px rgba(224,107,94,0.4)',
              }}
            >
              ● {reversiblePotential}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '212,167,106'
}
