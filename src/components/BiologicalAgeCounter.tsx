import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect } from 'react'

interface BiologicalAgeCounterProps {
  value: number
  chronologicalAge: number
  label?: string
  size?: 'sm' | 'lg'
}

export default function BiologicalAgeCounter({ value, chronologicalAge, label = 'Biological Age', size = 'lg' }: BiologicalAgeCounterProps) {
  const motionValue = useMotionValue(chronologicalAge)
  const rounded = useTransform(motionValue, (v) => Math.round(v * 10) / 10)
  const diff = value - chronologicalAge
  const isOlder = diff > 0.5
  const isYounger = diff < -0.5

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1] as const,
    })
    return controls.stop
  }, [value, motionValue])

  const color = isOlder ? 'var(--color-coral)' : isYounger ? 'var(--color-sage)' : 'var(--color-amber)'
  const glowColor = isOlder ? 'rgba(224,107,94,0.35)' : isYounger ? 'rgba(139,170,127,0.35)' : 'rgba(232,152,90,0.35)'

  return (
    <div className="text-center">
      <p
        className="text-xs font-semibold mb-2 uppercase tracking-widest"
        style={{ color: 'var(--color-warm-brown-light)', letterSpacing: '0.14em' }}
      >
        {label}
      </p>
      <motion.div
        className={`font-[family-name:var(--font-display)] font-bold ${size === 'lg' ? 'text-5xl' : 'text-3xl'} relative inline-block`}
        style={{
          color,
          textShadow: `0 0 24px ${glowColor}, 0 2px 8px rgba(61,43,31,0.12)`,
          filter: `drop-shadow(0 0 12px ${glowColor})`,
        }}
        animate={{
          textShadow: [
            `0 0 20px ${glowColor}, 0 2px 8px rgba(61,43,31,0.08)`,
            `0 0 40px ${glowColor}, 0 2px 8px rgba(61,43,31,0.1)`,
            `0 0 20px ${glowColor}, 0 2px 8px rgba(61,43,31,0.08)`,
          ],
        }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.span>{rounded}</motion.span>
      </motion.div>
      {Math.abs(diff) > 0.5 && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-2 inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold"
          style={{
            background: isOlder
              ? 'rgba(224,107,94,0.1)'
              : isYounger
              ? 'rgba(139,170,127,0.1)'
              : 'rgba(232,152,90,0.1)',
            color,
            border: `1px solid ${isOlder ? 'rgba(224,107,94,0.3)' : isYounger ? 'rgba(139,170,127,0.3)' : 'rgba(232,152,90,0.3)'}`,
            boxShadow: `0 2px 12px ${glowColor}, inset 0 1px 0 rgba(255,255,255,0.6)`,
          }}
        >
          {isOlder ? '▲' : '▼'} {isOlder ? '+' : ''}{Math.round(diff)} yrs vs chrono
        </motion.div>
      )}
    </div>
  )
}
