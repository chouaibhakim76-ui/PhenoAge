import { motion } from 'framer-motion'
import DNAStrand from '../components/DNAStrand'
import { createGeneRegions } from '../lib/geneRegions'

interface WelcomeProps {
  onBegin: () => void
}

export default function Welcome({ onBegin }: WelcomeProps) {
  const regions = createGeneRegions()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4">
      {/* Warm gradient orbs + floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #E8985A 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #E06B5E 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-1/3 right-1/4 w-[300px] h-[300px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #D4A76A 0%, transparent 70%)' }}
        />
        {/* Floating ambient particles */}
        {([...Array(16)] as unknown[]).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width:  `${3 + (i % 4) * 2.5}px`,
              height: `${3 + (i % 4) * 2.5}px`,
              left: `${(i * 6.5 + 4) % 92}%`,
              top:  `${(i * 11  + 8) % 85}%`,
              background: i % 3 === 0
                ? 'rgba(232,152,90,0.55)'
                : i % 3 === 1
                ? 'rgba(224,107,94,0.45)'
                : 'rgba(212,167,106,0.5)',
              animation: `float-particle ${2.8 + (i % 5) * 0.65}s ease-in-out ${(i * 0.38) % 2.5}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center w-full">
        {/* Logo mark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
          className="mb-12"
        >
          <svg width="56" height="56" viewBox="0 0 56 56" className="mx-auto mb-4">
            <circle cx="28" cy="28" r="26" stroke="#E8985A" strokeWidth="1.5" fill="none" opacity="0.4" />
            <circle cx="28" cy="28" r="20" stroke="#D4A76A" strokeWidth="1" fill="none" opacity="0.3" />
            <path d="M14 28 Q21 18, 28 28 Q35 38, 42 28" stroke="#E06B5E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M14 28 Q21 38, 28 28 Q35 18, 42 28" stroke="#D4A76A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <circle cx="21" cy="24" r="2.5" fill="#E8985A" />
            <circle cx="35" cy="32" r="2.5" fill="#E06B5E" />
            <circle cx="28" cy="28" r="2" fill="#D4A76A" />
          </svg>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
          className="font-[family-name:var(--font-display)] text-5xl md:text-7xl font-bold text-[var(--color-warm-brown)] leading-tight mb-6"
        >
          Your lifestyle is{' '}
          <span className="animated-gradient-text">
            rewriting
          </span>{' '}
          your DNA.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-lg md:text-xl text-[var(--color-warm-brown-light)] max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Every day, invisible chemical tags attach to your genes — turning them on or off.
          This is epigenetics. See how your choices shape your biological destiny.
        </motion.p>

        {/* DNA Strand */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.7 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
          className="mb-16 px-4"
        >
          <DNAStrand
            regions={regions}
            height={140}
            animate={true}
            showLabels={false}
          />
        </motion.div>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          onClick={onBegin}
          className="btn-warm text-lg px-12 py-5"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          Begin Your Journey
          <svg className="inline-block ml-2 -mr-1" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="text-xs text-[var(--color-warm-brown-light)] mt-8 opacity-60"
        >
          A simulation by Hakim Chouaib — Health Informatics Research
        </motion.p>
      </div>
    </div>
  )
}
