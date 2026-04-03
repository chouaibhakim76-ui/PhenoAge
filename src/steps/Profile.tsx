import { useState } from 'react'
import { motion } from 'framer-motion'
import type { UserProfile } from '../types'
import { stressLabels, dietLabels, exerciseLabels, sleepLabels } from '../lib/labels'

interface ProfileProps {
  onSubmit: (profile: UserProfile) => void
}

const pollutionOptions = [
  { label: 'Low', value: 2, desc: 'Rural area, clean air' },
  { label: 'Medium', value: 5, desc: 'Suburban, moderate traffic' },
  { label: 'High', value: 7, desc: 'Urban, heavy traffic' },
  { label: 'Very High', value: 9, desc: 'Industrial area' },
]

const yearOptions = [5, 10, 20, 40]

function fadeUp(delay: number) {
  return {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] as const },
  }
}

export default function Profile({ onSubmit }: ProfileProps) {
  const [age, setAge] = useState(35)
  const [stress, setStress] = useState(5)
  const [diet, setDiet] = useState(5)
  const [exercise, setExercise] = useState(5)
  const [sleep, setSleep] = useState(5)
  const [airPollution, setAirPollution] = useState(5)
  const [smoking, setSmoking] = useState(false)
  const [simulationYears, setSimulationYears] = useState(20)

  const handleSubmit = () => {
    onSubmit({ age, stress, diet, exercise, sleep, airPollution, smoking, simulationYears })
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20">
      {/* Warm background orb */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #D4A76A 0%, transparent 70%)' }} />
      </div>

      <motion.div className="relative z-10 max-w-2xl w-full mx-auto" {...fadeUp(0)}>
        <motion.h1
          className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-bold text-[var(--color-warm-brown)] text-center mb-3"
          {...fadeUp(0.1)}
        >
          Tell us about your life.
        </motion.h1>
        <motion.p
          className="text-center text-[var(--color-warm-brown-light)] mb-12 text-lg"
          {...fadeUp(0.2)}
        >
          Your honest answers help us model your unique epigenetic journey.
        </motion.p>

        <div className="space-y-8">
          {/* Age */}
          <motion.div className="warm-card" {...fadeUp(0.25)}>
            <label className="block text-sm font-medium text-[var(--color-warm-brown-light)] mb-2">Your Age</label>
            <div className="flex items-center gap-4">
              <input
                type="number"
                min={20}
                max={80}
                value={age}
                onChange={e => setAge(Math.min(80, Math.max(20, parseInt(e.target.value) || 20)))}
                className="w-24 text-center text-3xl font-[family-name:var(--font-display)] font-bold text-[var(--color-warm-brown)] bg-[var(--color-cream)] border-2 border-[var(--color-cream-dark)] rounded-2xl py-3 focus:outline-none focus:border-[var(--color-amber)] transition-colors"
              />
              <input
                type="range"
                min={20}
                max={80}
                value={age}
                onChange={e => setAge(parseInt(e.target.value))}
                className="flex-1"
                style={{
                  background: `linear-gradient(90deg, var(--color-amber) 0%, var(--color-amber) ${((age - 20) / 60) * 100}%, var(--color-cream-dark) ${((age - 20) / 60) * 100}%, var(--color-cream-dark) 100%)`,
                }}
              />
            </div>
          </motion.div>

          {/* Sliders */}
          {[
            { label: 'How stressed are you day-to-day?', value: stress, setter: setStress, labels: stressLabels, invert: true },
            { label: 'How would you rate your diet?', value: diet, setter: setDiet, labels: dietLabels, invert: false },
            { label: 'How often do you exercise?', value: exercise, setter: setExercise, labels: exerciseLabels, invert: false },
            { label: 'How well do you sleep?', value: sleep, setter: setSleep, labels: sleepLabels, invert: false },
          ].map(({ label, value, setter, labels, invert }, i) => (
            <motion.div key={label} className="warm-card" {...fadeUp(0.3 + i * 0.05)}>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-medium text-[var(--color-warm-brown-light)]">{label}</label>
                <div className="text-right">
                  <span
                    className="block text-sm font-semibold px-3 py-1 rounded-full"
                    style={{
                      background: (invert ? value >= 7 : value <= 3) ? 'rgba(224,107,94,0.12)' : (invert ? value >= 4 : value <= 6) ? 'rgba(212,167,106,0.12)' : 'rgba(139,170,127,0.12)',
                      color: (invert ? value >= 7 : value <= 3) ? 'var(--color-coral)' : (invert ? value >= 4 : value <= 6) ? 'var(--color-gold)' : 'var(--color-sage)',
                    }}
                  >
                    {labels[value][0]}
                  </span>
                  <span className="block text-[10px] text-[var(--color-warm-brown-light)] opacity-55 mt-1 pr-1">
                    {labels[value][1]}
                  </span>
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={10}
                value={value}
                onChange={e => setter(parseInt(e.target.value))}
                className="w-full"
                style={{
                  background: `linear-gradient(90deg, var(--color-amber) 0%, var(--color-amber) ${value * 10}%, var(--color-cream-dark) ${value * 10}%, var(--color-cream-dark) 100%)`,
                }}
              />
              <div className="flex justify-between mt-1">
                <span className="text-[10px] text-[var(--color-warm-brown-light)] opacity-50">0</span>
                <span className="text-[10px] text-[var(--color-warm-brown-light)] opacity-50">10</span>
              </div>
            </motion.div>
          ))}

          {/* Air Pollution */}
          <motion.div className="warm-card" {...fadeUp(0.55)}>
            <label className="block text-sm font-medium text-[var(--color-warm-brown-light)] mb-3">
              Air pollution exposure
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {pollutionOptions.map(opt => (
                <button
                  key={opt.label}
                  onClick={() => setAirPollution(opt.value)}
                  className="p-3 rounded-2xl border-2 text-center transition-all duration-300"
                  style={{
                    borderColor: airPollution === opt.value ? 'var(--color-amber)' : 'var(--color-cream-dark)',
                    background: airPollution === opt.value ? 'rgba(232,152,90,0.08)' : 'transparent',
                  }}
                >
                  <span className="block text-sm font-semibold text-[var(--color-warm-brown)]">{opt.label}</span>
                  <span className="block text-[10px] text-[var(--color-warm-brown-light)] mt-0.5">{opt.desc}</span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Smoking Toggle */}
          <motion.div className="warm-card" {...fadeUp(0.6)}>
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-[var(--color-warm-brown-light)]">Do you smoke?</label>
                <p className="text-xs text-[var(--color-warm-brown-light)] opacity-60 mt-0.5">
                  Smoking dramatically accelerates gene methylation
                </p>
              </div>
              <button
                onClick={() => setSmoking(!smoking)}
                className="relative w-16 h-9 rounded-full transition-all duration-300 flex-shrink-0"
                style={{
                  background: smoking
                    ? 'linear-gradient(135deg, var(--color-coral), var(--color-burgundy))'
                    : 'var(--color-cream-dark)',
                }}
              >
                <motion.div
                  className="absolute top-1 w-7 h-7 rounded-full bg-white shadow-md"
                  animate={{ left: smoking ? 32 : 4 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              </button>
            </div>
          </motion.div>

          {/* Simulation Years */}
          <motion.div className="warm-card" {...fadeUp(0.65)}>
            <label className="block text-sm font-medium text-[var(--color-warm-brown-light)] mb-3">
              How many years to simulate?
            </label>
            <div className="flex gap-3">
              {yearOptions.map(y => (
                <button
                  key={y}
                  onClick={() => setSimulationYears(y)}
                  className="flex-1 py-3 rounded-2xl font-semibold text-lg transition-all duration-300 border-2"
                  style={{
                    borderColor: simulationYears === y ? 'var(--color-amber)' : 'var(--color-cream-dark)',
                    background: simulationYears === y ? 'linear-gradient(135deg, rgba(232,152,90,0.1), rgba(224,107,94,0.05))' : 'transparent',
                    color: simulationYears === y ? 'var(--color-amber)' : 'var(--color-warm-brown-light)',
                  }}
                >
                  {y}
                  <span className="block text-xs font-normal opacity-60">years</span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Submit */}
          <motion.div className="text-center pt-4" {...fadeUp(0.7)}>
            <motion.button
              onClick={handleSubmit}
              className="btn-warm text-lg px-12 py-5"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Simulate My Epigenome
              <svg className="inline-block ml-2" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
