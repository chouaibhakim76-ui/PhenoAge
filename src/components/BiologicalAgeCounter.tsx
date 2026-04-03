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
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1] as const,
    })
    return controls.stop
  }, [value, motionValue])

  const color = isOlder ? 'var(--color-coral)' : isYounger ? 'var(--color-sage)' : 'var(--color-warm-brown)'

  return (
    <div className="text-center">
      <p className="text-xs font-medium mb-1" style={{ color: 'var(--color-warm-brown-light)' }}>
        {label}
      </p>
      <motion.div
        className={`font-[family-name:var(--font-display)] font-bold ${size === 'lg' ? 'text-4xl' : 'text-2xl'}`}
        style={{ color }}
      >
        <motion.span>{rounded}</motion.span>
      </motion.div>
      {Math.abs(diff) > 0.5 && (
        <motion.p
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs mt-1 font-medium"
          style={{ color }}
        >
          {isOlder ? `+${Math.round(diff)}` : Math.round(diff)} years
        </motion.p>
      )}
    </div>
  )
}
