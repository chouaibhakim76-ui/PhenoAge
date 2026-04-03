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
    x: direction === 'forward' ? 100 : -100,
    scale: 0.97,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
  exit: (direction: string) => ({
    opacity: 0,
    x: direction === 'forward' ? -100 : 100,
    scale: 0.97,
    transition: {
      duration: 0.5,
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
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
