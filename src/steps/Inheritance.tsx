import { motion } from 'framer-motion'
import type { SimulationResult } from '../types'

interface InheritanceProps {
  result: SimulationResult
  onNext: () => void
}

export default function Inheritance({ result, onNext }: InheritanceProps) {
  const lockedMarks = result.years[result.years.length - 1]?.regions
    .flatMap(r => r.sites)
    .filter(s => s.locked).length || 0

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-20 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #2D1B2E 0%, #3D2838 30%, #4A2040 60%, #2D1B2E 100%)',
      }}
    >
      {/* Warm ambient glow — NOT dark-void, think candlelight */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(ellipse, #E8985A 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #D4A76A 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-[family-name:var(--font-display)] text-4xl md:text-6xl font-bold text-[#F5E6D0] leading-tight mb-8"
        >
          Some of this will pass{' '}
          <span className="bg-gradient-to-r from-[#E8985A] to-[#E06B5E] bg-clip-text text-transparent">
            to your children.
          </span>
        </motion.h1>

        {/* DNA inheritance animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="relative my-16"
        >
          <svg viewBox="0 0 600 200" className="w-full max-w-[600px] mx-auto">
            <defs>
              <linearGradient id="parent-strand" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#D4A76A" />
                <stop offset="100%" stopColor="#E8985A" />
              </linearGradient>
              <linearGradient id="child-strand" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E06B5E" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#C07898" stopOpacity="0.6" />
              </linearGradient>
            </defs>

            {/* Parent strand */}
            <motion.path
              d="M 50 70 Q 150 30, 250 70 Q 350 110, 450 70 Q 500 50, 550 70"
              fill="none"
              stroke="url(#parent-strand)"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 0.8 }}
            />
            <motion.path
              d="M 50 90 Q 150 130, 250 90 Q 350 50, 450 90 Q 500 110, 550 90"
              fill="none"
              stroke="url(#parent-strand)"
              strokeWidth="3"
              strokeOpacity="0.6"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 0.8 }}
            />

            {/* Methylation marks on parent */}
            {[100, 180, 260, 380, 450].map((cx, i) => (
              <motion.circle
                key={`parent-mark-${i}`}
                cx={cx}
                cy={70 + Math.sin(cx * 0.02) * 15}
                r="4"
                fill="#E06B5E"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 2.5 + i * 0.2 }}
              />
            ))}

            {/* Labels */}
            <motion.text
              x="300" y="25"
              textAnchor="middle"
              fontSize="12"
              fill="#D4A76A"
              fontFamily="var(--font-body)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              Your DNA
            </motion.text>

            {/* Arrow indicating transfer */}
            <motion.path
              d="M 300 110 L 300 130"
              stroke="#E8985A"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.5 }}
              transition={{ delay: 3.5, duration: 0.5 }}
            />
            <motion.polygon
              points="295,130 300,140 305,130"
              fill="#E8985A"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 4 }}
            />

            {/* Child strand (smaller) */}
            <motion.path
              d="M 120 155 Q 200 135, 280 155 Q 360 175, 440 155"
              fill="none"
              stroke="url(#child-strand)"
              strokeWidth="2.5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.5, delay: 4 }}
            />
            <motion.path
              d="M 120 170 Q 200 190, 280 170 Q 360 150, 440 170"
              fill="none"
              stroke="url(#child-strand)"
              strokeWidth="2.5"
              strokeOpacity="0.5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.5, delay: 4 }}
            />

            {/* Transferred marks (fewer) */}
            {[180, 350].map((cx, i) => (
              <motion.circle
                key={`child-mark-${i}`}
                cx={cx}
                cy={155 + Math.sin(cx * 0.02) * 10}
                r="3"
                fill="#E06B5E"
                opacity="0.6"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.6 }}
                transition={{ delay: 5 + i * 0.3 }}
              />
            ))}

            <motion.text
              x="280" y="200"
              textAnchor="middle"
              fontSize="11"
              fill="#C07898"
              fontFamily="var(--font-body)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 5.5 }}
            >
              Your child's DNA
            </motion.text>
          </svg>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3, duration: 0.8 }}
          className="space-y-6 mb-12"
        >
          <p className="text-[#E8D5C0] text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Epigenetic changes don't always stop with you. Research has shown that some methylation patterns
            can be transmitted across generations — affecting your children and even grandchildren before they
            make a single lifestyle choice of their own.
          </p>

          <p className="text-[#E8D5C0] text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            The Dutch Hunger Winter of 1944–1945 revealed that children of famine-exposed mothers carried
            distinct methylation patterns decades later. The Överkalix studies in Sweden showed that a grandfather's
            diet could influence his grandchildren's disease risk. And the CALERIE twin studies demonstrated how
            identical DNA can diverge through different epigenetic writing.
          </p>

          {lockedMarks > 0 && (
            <p className="text-[#E8985A] text-sm font-medium max-w-xl mx-auto">
              Your simulation identified {lockedMarks} permanently locked methylation marks —
              some of these may carry forward.
            </p>
          )}
        </motion.div>

        {/* Citations */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4 }}
          className="text-left rounded-2xl p-6 mb-10 max-w-2xl mx-auto"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(232,152,90,0.15)' }}
        >
          <p className="text-xs text-[#D4A76A] font-semibold mb-3">Referenced Studies</p>
          <ul className="space-y-2 text-xs text-[#E8D5C0] opacity-70 leading-relaxed">
            <li>Pembrey, M.E. et al. (2006). Sex-specific, male-line transgenerational responses in humans. <em>European Journal of Human Genetics</em>, 14, 159–166.</li>
            <li>Heijmans, B.T. et al. (2008). Persistent epigenetic differences — the Dutch Hunger Winter. <em>PNAS</em>, 105, 17046–17049.</li>
            <li>Ravelli, A.C.J. et al. (1998). Glucose tolerance in adults after prenatal exposure to famine. <em>The Lancet</em>, 351, 173–177.</li>
          </ul>
        </motion.div>

        {/* CTA */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4.5 }}
          onClick={onNext}
          className="px-12 py-5 rounded-full font-semibold text-lg transition-all"
          style={{
            background: 'linear-gradient(135deg, #E8985A, #D4A76A)',
            color: '#2D1B2E',
            boxShadow: '0 4px 24px rgba(232,152,90,0.3)',
          }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          See Your Full Report
          <svg className="inline-block ml-2" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </motion.button>
      </div>
    </div>
  )
}
