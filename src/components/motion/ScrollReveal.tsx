"use client";

import React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

interface ScrollRevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  rotateX?: number;
  scale?: number;
  className?: string;
  viewportMargin?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  duration = 0.65,
  yOffset = 28,
  rotateX = 5,
  scale = 0.98,
  className = "",
  viewportMargin = "-50px",
  ...props
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: yOffset,
        rotateX: rotateX,
        scale: scale,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        rotateX: 0,
        scale: 1,
      }}
      viewport={{ once: true, margin: viewportMargin }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{
        transformPerspective: 1000,
        ...props.style,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export default ScrollReveal;
