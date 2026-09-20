/**
 * Apple-inspired motion tokens — long, soft easings; small travel; restrained blur.
 */
export const appleEase = [0.22, 1, 0.36, 1] as const

export const appleTransition = {
  duration: 1,
  ease: appleEase,
}

export const appleSpring = {
  type: "spring" as const,
  stiffness: 80,
  damping: 20,
  mass: 1,
}

export const fadeUp = {
  hidden: { opacity: 0, y: 36, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: appleTransition,
  },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { ...appleTransition, duration: 0.9 },
  },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.96, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: appleTransition,
  },
}

export const slideInRight = {
  hidden: { opacity: 0, x: 40, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: appleTransition,
  },
}

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
}

export const staggerFast = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
}

export const viewportOnce = {
  once: true,
  amount: 0.25,
  margin: "0px 0px -8% 0px",
} as const
