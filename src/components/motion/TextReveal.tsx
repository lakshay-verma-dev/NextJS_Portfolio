"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";

interface TextRevealProps {
  text: string;
  className?: string;
  highlightText?: string;
  highlightClassName?: string;
  delay?: number;
  stagger?: number;
}

export function TextReveal({
  text,
  className = "",
  highlightText,
  highlightClassName = "text-[#637545]",
  delay = 0.1,
  stagger = 0.045,
}: TextRevealProps) {
  const words = text.split(" ");

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const child: Variants = {
    hidden: {
      opacity: 0,
      y: 35,
      rotateX: -20,
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 140,
        mass: 0.8,
      },
    },
  };

  return (
    <motion.span
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className={`inline-block ${className}`}
      style={{ perspective: 1000 }}
    >
      {words.map((word, index) => {
        const isHighlight =
          highlightText &&
          highlightText.toLowerCase().includes(word.toLowerCase().replace(/[^a-zA-Z]/g, ""));

        return (
          <span
            key={index}
            className="inline-block overflow-hidden pb-1 align-bottom"
          >
            <motion.span
              variants={child}
              className={`inline-block ${isHighlight ? highlightClassName : ""}`}
            >
              {word}&nbsp;
            </motion.span>
          </span>
        );
      })}
    </motion.span>
  );
}

export default TextReveal;
