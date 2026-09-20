"use client"

import { motion, useReducedMotion } from "framer-motion"

import {
  fadeUp,
  scaleIn,
  slideInRight,
  staggerContainer,
  staggerFast,
  viewportOnce,
} from "@/lib/motion"
import { cn } from "@/lib/utils"

type RevealProps = {
  children: React.ReactNode
  className?: string
  variant?: "fadeUp" | "fadeIn" | "scaleIn" | "slideInRight"
  delay?: number
}

const variantsMap = {
  fadeUp,
  fadeIn: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
    },
  },
  scaleIn,
  slideInRight,
}

export function Reveal({
  children,
  className,
  variant = "fadeUp",
  delay = 0,
}: RevealProps) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={cn(className)}
      variants={variantsMap[variant]}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      custom={delay}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  )
}

type StaggerProps = {
  children: React.ReactNode
  className?: string
  fast?: boolean
  as?: "div" | "ul"
}

export function Stagger({
  children,
  className,
  fast = false,
  as = "div",
}: StaggerProps) {
  const reduce = useReducedMotion()
  const variants = fast ? staggerFast : staggerContainer

  if (reduce) {
    const Tag = as
    return <Tag className={className}>{children}</Tag>
  }

  if (as === "ul") {
    return (
      <motion.ul
        className={className}
        variants={variants}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        {children}
      </motion.ul>
    )
  }

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {children}
    </motion.div>
  )
}

type StaggerItemProps = {
  children: React.ReactNode
  className?: string
  as?: "div" | "li"
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: StaggerItemProps) {
  const reduce = useReducedMotion()

  if (reduce) {
    const Tag = as
    return <Tag className={className}>{children}</Tag>
  }

  if (as === "li") {
    return (
      <motion.li className={className} variants={fadeUp}>
        {children}
      </motion.li>
    )
  }

  return (
    <motion.div className={className} variants={fadeUp}>
      {children}
    </motion.div>
  )
}
