import { motion } from 'framer-motion'
import type { AppStep } from '../types'

interface NavbarProps {
  currentStep: AppStep
  onStepClick: (step: AppStep) => void
  onReset: () => void
}

const stepLabels = ['Profile', 'Simulation', 'Risks', 'Intervene', 'Inheritance', 'Report']

export default function Navbar({ currentStep, onStepClick, onReset }: NavbarProps) {
  if (currentStep === 0) return null

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-3"
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.82) 0%, rgba(255,252,247,0.78) 100%)',
        backdropFilter: 'blur(32px) saturate(1.6)',
        WebkitBackdropFilter: 'blur(32px) saturate(1.6)',
        borderBottom: '1px solid rgba(212,167,106,0.2)',
        boxShadow:
          '0 1px 0 rgba(255,255,255,0.9) inset, 0 4px 24px rgba(61,43,31,0.07), 0 1px 4px rgba(61,43,31,0.04)',
      }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Left: back + logo */}
        <div className="flex items-center gap-1">
          {currentStep > 0 && (
            <motion.button
              key={`back-${currentStep}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => onStepClick((currentStep - 1) as AppStep)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:bg-[var(--color-cream-dark)] group mr-1"
              style={{ color: 'var(--color-warm-brown-light)' }}
              title="Go back one step"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                   className="transition-transform duration-200 group-hover:-translate-x-0.5">
                <path d="M19 12H5M12 5l-7 7 7 7"/>
              </svg>
              <span className="hidden md:inline">Back</span>
            </motion.button>
          )}
          {/* Logo */}
          <div className="flex items-center gap-2">
            <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="18" stroke="#E8985A" strokeWidth="2" fill="none" />
              <path d="M12 20 Q16 14, 20 20 Q24 26, 28 20" stroke="#E06B5E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M12 20 Q16 26, 20 20 Q24 14, 28 20" stroke="#D4A76A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <circle cx="16" cy="18" r="2" fill="#E8985A" opacity="0.7" />
              <circle cx="24" cy="22" r="2" fill="#E06B5E" opacity="0.7" />
            </svg>
            <span className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-warm-brown)]">
              EpiGenome
            </span>
          </div>
        </div>

        {/* Step indicators */}
        <div className="hidden md:flex items-center gap-2">
          {stepLabels.map((label, i) => {
            const stepNum = (i + 1) as AppStep
            const isActive = currentStep === stepNum
            const isCompleted = currentStep > stepNum
            return (
              <button
                key={i}
                onClick={() => isCompleted ? onStepClick(stepNum) : undefined}
                className="flex items-center gap-1.5 group"
                disabled={!isCompleted && !isActive}
              >
                <div
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300${isActive ? ' step-dot-active' : ''}`}
                  style={{
                    background: isActive
                      ? 'linear-gradient(135deg, #E8985A, #E06B5E)'
                      : isCompleted
                      ? '#8BAA7F'
                      : '#E8D5C0',
                    transform: isActive ? 'scale(1.3)' : 'scale(1)',
                    boxShadow: isActive ? '0 0 12px rgba(232,152,90,0.4)' : 'none',
                  }}
                />
                <span
                  className="text-xs font-medium transition-colors duration-300"
                  style={{ color: isActive ? '#3D2B1F' : isCompleted ? '#8BAA7F' : '#C4B5A0' }}
                >
                  {label}
                </span>
                {i < stepLabels.length - 1 && (
                  <div className="w-6 h-px mx-1" style={{ background: isCompleted ? '#8BAA7F' : '#E8D5C0' }} />
                )}
              </button>
            )
          })}
        </div>

        {/* Reset */}
        <button
          onClick={onReset}
          className="text-sm font-medium px-4 py-2 rounded-full transition-all duration-300"
          style={{
            color: 'var(--color-warm-brown-light)',
            border: '1px solid transparent',
          }}
          onMouseEnter={e => {
            const el = e.currentTarget
            el.style.background = 'rgba(232,152,90,0.08)'
            el.style.borderColor = 'rgba(232,152,90,0.25)'
            el.style.color = 'var(--color-amber)'
          }}
          onMouseLeave={e => {
            const el = e.currentTarget
            el.style.background = 'transparent'
            el.style.borderColor = 'transparent'
            el.style.color = 'var(--color-warm-brown-light)'
          }}
        >
          Start Over
        </button>
      </div>
    </motion.nav>
  )
}
