import type { ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface StepTransitionProps {
  children: ReactNode
  stepKey: number
  direction?: 'forward' | 'backward'
}

const variants = {
  enter: (direction: string) => ({
    opacity: 0,
    x: direction === 'forward' ? 80 : -80,
    y: 16,
    scale: 0.96,
    rotateY: direction === 'forward' ? 4 : -4,
    filter: 'blur(4px)',
  }),
  center: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    rotateY: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.75,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
  exit: (direction: string) => ({
    opacity: 0,
    x: direction === 'forward' ? -60 : 60,
    y: -8,
    scale: 0.97,
    rotateY: direction === 'forward' ? -3 : 3,
    filter: 'blur(3px)',
    transition: {
      duration: 0.45,
      ease: [0.7, 0, 0.84, 0] as const,
    },
  }),
}

export default function StepTransition({ children, stepKey, direction = 'forward' }: StepTransitionProps) {
  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={stepKey}
        custom={direction}
        variants={variants}
        initial="enter"
        animate="center"
        exit="exit"
        className="w-full"
        style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
