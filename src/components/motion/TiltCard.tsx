"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number; // Maximum tilt angle in degrees (default: 8)
  perspective?: number; // Perspective distance in px (default: 1000)
  enableSpotlight?: boolean; // Subtle radial cursor spotlight highlight
  spotlightColor?: string; // Color of the ambient hover spotlight
  style?: React.CSSProperties;
  onClick?: () => void;
  cursorText?: string; // Optional contextual cursor text (e.g. "View", "Explore")
}

export function TiltCard({
  children,
  className = "",
  maxTilt = 7.5,
  perspective = 1100,
  enableSpotlight = true,
  spotlightColor = "rgba(99, 117, 69, 0.16)",
  style = {},
  onClick,
  cursorText,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isPointerFine, setIsPointerFine] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Normalized mouse coordinates from -1 to 1
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Absolute pixel coordinates for spotlight
  const [spotlightPos, setSpotlightPos] = useState({ x: 0, y: 0 });

  // Spring physics for buttery-smooth tilt damping
  const springConfig = { damping: 18, stiffness: 180, mass: 0.12 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // Derive tilt angles: moving mouse up (negative Y) tilts top forward (positive rotateX)
  const rotateX = useTransform(smoothMouseY, [-1, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothMouseX, [-1, 1], [-maxTilt, maxTilt]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsPointerFine(window.matchMedia("(pointer: fine)").matches);
    }
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isPointerFine || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Relative to center from -1 to 1
    const normX = (x / width) * 2 - 1;
    const normY = (y / height) * 2 - 1;

    mouseX.set(normX);
    mouseY.set(normY);

    if (enableSpotlight) {
      setSpotlightPos({ x, y });
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  if (!isPointerFine) {
    return (
      <div
        className={className}
        style={style}
        onClick={onClick}
        {...(cursorText ? { "data-cursor-text": cursorText } : {})}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        perspective: `${perspective}px`,
        transformStyle: "preserve-3d",
        ...style,
      }}
      className={`relative ${className}`}
      {...(cursorText ? { "data-cursor-text": cursorText } : {})}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative h-full w-full transition-shadow duration-300"
      >
        {children}

        {/* Dynamic interactive ambient green spotlight glow */}
        {enableSpotlight && (
          <div
            className={`pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
            style={{
              background: `radial-gradient(380px circle at ${spotlightPos.x}px ${spotlightPos.y}px, ${spotlightColor}, transparent 75%)`,
            }}
          />
        )}
      </motion.div>
    </motion.div>
  );
}

export default TiltCard;
