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

      {/* ── Deep layered aurora background ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Large morphing blob 1 – amber */}
        <div
          className="absolute"
          style={{
            top: '-15%', left: '-10%',
            width: 700, height: 700,
            background: 'radial-gradient(ellipse, rgba(232,152,90,0.22) 0%, rgba(232,152,90,0.06) 50%, transparent 70%)',
            animation: 'aurora-drift 14s ease-in-out infinite',
            filter: 'blur(40px)',
          }}
        />
        {/* Large morphing blob 2 – coral */}
        <div
          className="absolute"
          style={{
            bottom: '-20%', right: '-12%',
            width: 800, height: 800,
            background: 'radial-gradient(ellipse, rgba(224,107,94,0.20) 0%, rgba(224,107,94,0.05) 50%, transparent 70%)',
            animation: 'aurora-drift 18s ease-in-out 3s infinite reverse',
            filter: 'blur(50px)',
          }}
        />
        {/* Mid blob – gold */}
        <div
          className="absolute"
          style={{
            top: '30%', right: '15%',
            width: 450, height: 450,
            background: 'radial-gradient(ellipse, rgba(212,167,106,0.15) 0%, transparent 65%)',
            animation: 'aurora-drift 22s ease-in-out 6s infinite',
            filter: 'blur(35px)',
          }}
        />
        {/* Small accent – sage */}
        <div
          className="absolute"
          style={{
            top: '60%', left: '20%',
            width: 300, height: 300,
            background: 'radial-gradient(ellipse, rgba(139,170,127,0.12) 0%, transparent 60%)',
            animation: 'aurora-drift 16s ease-in-out 9s infinite reverse',
            filter: 'blur(30px)',
          }}
        />

        {/* Floating particles – richer mix */}
        {([...Array(28)] as unknown[]).map((_, i) => {
          const sizes = [3, 4, 5, 6, 8, 10, 3, 5]
          const sz = sizes[i % sizes.length]
          const colors = [
            'rgba(232,152,90,0.7)',
            'rgba(224,107,94,0.6)',
            'rgba(212,167,106,0.65)',
            'rgba(240,184,128,0.55)',
            'rgba(139,170,127,0.45)',
            'rgba(192,120,152,0.4)',
          ]
          const isRing = i % 5 === 0
          return (
            <div
              key={i}
              className="absolute"
              style={{
                width:  sz,
                height: sz,
                left: `${(i * 3.7 + 2) % 94}%`,
                top:  `${(i * 7.3 + 5) % 88}%`,
                borderRadius: '50%',
                background: isRing ? 'transparent' : colors[i % colors.length],
                border: isRing ? `1.5px solid ${colors[i % colors.length]}` : 'none',
                boxShadow: isRing ? 'none' : `0 0 ${sz * 2}px ${colors[i % colors.length]}`,
                animation: `float-particle ${3.2 + (i % 6) * 0.7}s ease-in-out ${(i * 0.31) % 3.2}s infinite`,
              }}
            />
          )
        })}
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 max-w-4xl mx-auto text-center w-full">

        {/* Logo mark — 3D glowing ring system */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotateX: 20 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as const }}
          className="mb-10 flex flex-col items-center"
        >
          <div className="relative inline-flex items-center justify-center" style={{ width: 100, height: 100 }}>
            {/* Pulsing halo rings */}
            {[0, 0.8, 1.6].map((delay, idx) => (
              <div
                key={idx}
                className="absolute rounded-full"
                style={{
                  inset: `${-8 - idx * 10}px`,
                  border: `${1.5 - idx * 0.3}px solid rgba(232,152,90,${0.35 - idx * 0.1})`,
                  animation: `halo-expand ${2.5 + idx * 0.4}s ease-out ${delay}s infinite`,
                }}
              />
            ))}
            {/* Main icon container */}
            <div
              style={{
                width: 80, height: 80,
                borderRadius: '50%',
                background: 'linear-gradient(145deg, rgba(255,255,255,0.95) 0%, rgba(255,248,235,0.9) 100%)',
                boxShadow:
                  '0 4px 20px rgba(232,152,90,0.3), 0 12px 40px rgba(224,107,94,0.15), inset 0 2px 4px rgba(255,255,255,0.9), inset 0 -1px 0 rgba(200,150,100,0.2)',
                border: '1px solid rgba(232,152,90,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                animation: 'glow-breathe 3s ease-in-out infinite',
              }}
            >
              <svg width="52" height="52" viewBox="0 0 56 56">
                <defs>
                  <linearGradient id="strand1" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#F0B880" />
                    <stop offset="100%" stopColor="#E06B5E" />
                  </linearGradient>
                  <linearGradient id="strand2" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#D4A76A" />
                    <stop offset="100%" stopColor="#E8985A" />
                  </linearGradient>
                </defs>
                <circle cx="28" cy="28" r="26" stroke="#E8985A" strokeWidth="1" fill="none" opacity="0.3" />
                <path d="M10 28 Q18 14, 28 28 Q38 42, 46 28" stroke="url(#strand1)" strokeWidth="3" fill="none" strokeLinecap="round" />
                <path d="M10 28 Q18 42, 28 28 Q38 14, 46 28" stroke="url(#strand2)" strokeWidth="3" fill="none" strokeLinecap="round" />
                <circle cx="19" cy="22" r="3" fill="#F0B880" />
                <circle cx="37" cy="34" r="3" fill="#E06B5E" />
                <circle cx="28" cy="28" r="2.5" fill="#D4A76A" />
              </svg>
            </div>
          </div>

          {/* EpiGenome wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-5 font-[family-name:var(--font-display)] text-xl font-semibold tracking-widest uppercase"
            style={{
              background: 'linear-gradient(90deg, #8B7355, #E8985A, #8B7355)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '0.22em',
            }}
          >
            EpiGenome
          </motion.div>
        </motion.div>

        {/* Hero headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] as const }}
          className="font-[family-name:var(--font-display)] text-5xl md:text-7xl font-bold text-[var(--color-warm-brown)] leading-tight mb-6"
          style={{ textShadow: '0 2px 20px rgba(61,43,31,0.08)' }}
        >
          Your lifestyle is{' '}
          <br className="hidden md:block" />
          <span className="animated-gradient-text" style={{ fontSize: '1.05em' }}>
            rewriting
          </span>{' '}
          your DNA.
        </motion.h1>

        {/* Subtitle with floating pill badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-10"
        >
          <p className="text-lg md:text-xl text-[var(--color-warm-brown-light)] max-w-2xl mx-auto mb-6 leading-relaxed">
            Every day, invisible chemical tags attach to your genes — turning them on or off.
            This is epigenetics. See how your choices shape your biological destiny.
          </p>
          {/* Feature pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
            {[
              { label: '3D Methylation Sim', icon: '🧬' },
              { label: 'Personalised Risks', icon: '⚡' },
              { label: 'Lifestyle Impact', icon: '🌿' },
            ].map((pill) => (
              <div
                key={pill.label}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.88), rgba(255,248,235,0.8))',
                  border: '1px solid rgba(232,152,90,0.25)',
                  color: 'var(--color-warm-brown-light)',
                  boxShadow: '0 2px 12px rgba(61,43,31,0.06), inset 0 1px 0 rgba(255,255,255,0.85)',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <span>{pill.icon}</span>
                <span>{pill.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* DNA Strand — with glow container */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.6, y: 20 }}
          animate={{ opacity: 1, scaleX: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.65, ease: [0.16, 1, 0.3, 1] as const }}
          className="mb-14 px-4 relative"
        >
          {/* Glow under DNA */}
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none"
            style={{
              width: '60%', height: 60,
              background: 'radial-gradient(ellipse, rgba(232,152,90,0.2) 0%, transparent 70%)',
              filter: 'blur(18px)',
            }}
          />
          <DNAStrand
            regions={regions}
            height={150}
            animate={true}
            showLabels={false}
          />
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.05 }}
          className="flex flex-col items-center gap-4"
        >
          <motion.button
            onClick={onBegin}
            className="btn-warm text-lg px-14 py-5"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.96, y: 2 }}
            style={{ fontSize: '1.05rem', letterSpacing: '0.02em' }}
          >
            Begin Your Journey
            <svg className="inline-block ml-2.5 -mr-1" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.button>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 1 }}
            className="text-xs tracking-wider uppercase"
            style={{ color: 'var(--color-warm-brown-light)', opacity: 0.5, letterSpacing: '0.12em' }}
          >
            A simulation by Hakim Chouaib · Health Informatics Research
          </motion.p>
        </motion.div>
      </div>
    </div>
  )
}
