"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

interface TrailNode {
  x: number;
  y: number;
}

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const outerRingRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const textBadgeRef = useRef<HTMLDivElement | null>(null);
  const trailRef = useRef<HTMLDivElement[]>([]);

  const [isVisible, setIsVisible] = useState(false);
  const [cursorState, setCursorState] = useState<"default" | "hover" | "text">("default");
  const [cursorText, setCursorText] = useState("");
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [isMouseDown, setIsMouseDown] = useState(false);

  // Coordinate tracking for lerped trailing
  const mouseCoords = useRef({ x: -100, y: -100 });
  const ringCoords = useRef({ x: -100, y: -100 });
  const outerCoords = useRef({ x: -100, y: -100 });
  const glowCoords = useRef({ x: -100, y: -100 });

  // 4 kinetic trail nodes
  const trailPositions = useRef<TrailNode[]>([
    { x: -100, y: -100 },
    { x: -100, y: -100 },
    { x: -100, y: -100 },
    { x: -100, y: -100 },
  ]);

  const addRipple = useCallback((x: number, y: number) => {
    const id = Date.now();
    setRipples((prev) => [...prev.slice(-3), { id, x, y }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 650);
  }, []);

  useEffect(() => {
    // Only enable on desktop pointer-fine devices
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let animationFrameId: number;
    let isHoveringElement = false;
    let activeText = "";
    let tick = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseCoords.current.x = e.clientX;
      mouseCoords.current.y = e.clientY;

      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Check for contextual text (e.g. data-cursor-text="View")
      const textEl = target.closest("[data-cursor-text]") as HTMLElement | null;
      if (textEl) {
        const text = textEl.getAttribute("data-cursor-text") || "";
        activeText = text;
        setCursorText(text);
        setCursorState("text");
        isHoveringElement = true;
        return;
      }

      // Check for clickable/interactive items
      const interactiveEl = target.closest(
        "a, button, input, textarea, select, [role='button'], .interactive, [data-cursor='pointer']"
      );

      if (interactiveEl) {
        if (!isHoveringElement || activeText !== "") {
          setCursorText("");
          activeText = "";
          setCursorState("hover");
          isHoveringElement = true;
        }
      } else {
        if (isHoveringElement) {
          setCursorText("");
          activeText = "";
          setCursorState("default");
          isHoveringElement = false;
        }
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      setIsMouseDown(true);
      addRipple(e.clientX, e.clientY);
    };

    const onMouseUp = () => {
      setIsMouseDown(false);
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    // High performance lerp loop for 3D gyro tracking & comet trail
    const lerpRates = [0.38, 0.28, 0.20, 0.14];

    const animate = () => {
      tick++;
      const { x: targetX, y: targetY } = mouseCoords.current;

      // 1. Kinetic comet trail nodes
      for (let i = 0; i < 4; i++) {
        const prevTargetX = i === 0 ? targetX : trailPositions.current[i - 1].x;
        const prevTargetY = i === 0 ? targetY : trailPositions.current[i - 1].y;

        trailPositions.current[i].x += (prevTargetX - trailPositions.current[i].x) * lerpRates[i];
        trailPositions.current[i].y += (prevTargetY - trailPositions.current[i].y) * lerpRates[i];

        if (trailRef.current[i]) {
          trailRef.current[i].style.transform = `translate3d(${trailPositions.current[i].x}px, ${trailPositions.current[i].y}px, 0)`;
        }
      }

      // 2. Middle Gyro Ring follows with smooth damping (lerp factor 0.18)
      const prevRingX = ringCoords.current.x;
      const prevRingY = ringCoords.current.y;
      ringCoords.current.x += (targetX - ringCoords.current.x) * 0.18;
      ringCoords.current.y += (targetY - ringCoords.current.y) * 0.18;

      // Outer Orbital Compass Ring follows with softer damping (lerp factor 0.12)
      outerCoords.current.x += (targetX - outerCoords.current.x) * 0.12;
      outerCoords.current.y += (targetY - outerCoords.current.y) * 0.12;

      // 3D Gyro tilt angle based on velocity vector
      const vx = ringCoords.current.x - prevRingX;
      const vy = ringCoords.current.y - prevRingY;
      const tiltX = Math.max(-32, Math.min(32, -vy * 1.6));
      const tiltY = Math.max(-32, Math.min(32, vx * 1.6));

      // Ambient glow trails with softest damping (lerp factor 0.08)
      glowCoords.current.x += (targetX - glowCoords.current.x) * 0.08;
      glowCoords.current.y += (targetY - glowCoords.current.y) * 0.08;

      // Dynamic scales based on state
      const baseScale = isMouseDown ? 0.84 : cursorState === "hover" ? 1.25 : 1;
      const compassSpin = tick * 0.55;

      // Update direct DOM transforms (60/120fps hardware accelerated)
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) scale(${isMouseDown ? 0.8 : 1})`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringCoords.current.x}px, ${ringCoords.current.y}px, 0) perspective(450px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(${baseScale})`;
      }

      if (outerRingRef.current) {
        outerRingRef.current.style.transform = `translate3d(${outerCoords.current.x}px, ${outerCoords.current.y}px, 0) perspective(450px) rotateX(${-tiltX * 0.5}deg) rotateY(${-tiltY * 0.5}deg) rotateZ(${compassSpin}deg) scale(${baseScale})`;
      }

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowCoords.current.x}px, ${glowCoords.current.y}px, 0)`;
      }

      if (textBadgeRef.current) {
        textBadgeRef.current.style.transform = `translate3d(${ringCoords.current.x + 16}px, ${ringCoords.current.y + 16}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isVisible, addRipple, isMouseDown, cursorState]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden hidden md:block">
      {/* 1. Ambient trailing forest-green celestial aura glow */}
      <div
        ref={glowRef}
        className={`pointer-events-none fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl transition-opacity duration-300 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          width: cursorState === "hover" ? 160 : 110,
          height: cursorState === "hover" ? 160 : 110,
          background:
            cursorState === "hover"
              ? "radial-gradient(circle, rgba(99, 117, 69, 0.28) 0%, rgba(155, 166, 133, 0.08) 50%, transparent 70%)"
              : "radial-gradient(circle, rgba(99, 117, 69, 0.16) 0%, rgba(155, 166, 133, 0.04) 50%, transparent 70%)",
        }}
      />

      {/* 2. Kinetic Comet Starlight Trail Nodes */}
      {[0, 1, 2, 3].map((idx) => (
        <div
          key={idx}
          ref={(el) => {
            if (el) trailRef.current[idx] = el;
          }}
          className={`pointer-events-none fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F1F2EC] shadow-[0_0_6px_rgba(155,166,133,0.7)] transition-opacity duration-150 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
          style={{
            width: 3.5 - idx * 0.6,
            height: 3.5 - idx * 0.6,
            opacity: isVisible ? 0.65 - idx * 0.14 : 0,
          }}
        />
      ))}

      {/* 3. Outer 3D Orbital Compass Ring with Micro-Notches */}
      <div
        ref={outerRingRef}
        className={`pointer-events-none fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-sage-primary/30 transition-opacity duration-200 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          width: cursorState === "hover" ? 44 : 36,
          height: cursorState === "hover" ? 44 : 36,
        }}
      >
        {/* Compass Crosshair Ticks */}
        <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 h-1 w-0.5 bg-sage-primary/60" />
        <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 h-1 w-0.5 bg-sage-primary/60" />
        <span className="absolute top-1/2 -left-0.5 -translate-y-1/2 h-0.5 w-1 bg-sage-primary/60" />
        <span className="absolute top-1/2 -right-0.5 -translate-y-1/2 h-0.5 w-1 bg-sage-primary/60" />
      </div>

      {/* 4. Middle 3D Gyro Ring with Velocity Tilt */}
      <div
        ref={ringRef}
        className={`pointer-events-none fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-200 ease-out ${
          isVisible ? "opacity-100" : "opacity-0"
        } ${
          cursorState === "text"
            ? "h-11 w-11 border-sage-primary/70 bg-sage-primary/15 backdrop-blur-[2px] shadow-[0_0_20px_rgba(99,117,69,0.45)]"
            : cursorState === "hover"
              ? "h-10 w-10 border-sage-primary bg-sage-primary/[0.18] backdrop-blur-[1px] shadow-[0_0_18px_rgba(99,117,69,0.4)]"
              : "h-7 w-7 border-sage-primary/50 bg-sage-primary/[0.05]"
        }`}
      />

      {/* 5. Precision Center Starlight Dot */}
      <div
        ref={dotRef}
        className={`pointer-events-none fixed top-0 left-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F1F2EC] shadow-[0_0_8px_rgba(241,242,236,0.9)] transition-all duration-150 ${
          isVisible && cursorState !== "text" ? "opacity-100" : "opacity-0"
        } ${cursorState === "hover" ? "bg-sage-primary shadow-[0_0_8px_rgba(155,166,133,1)] scale-125" : ""}`}
      />

      {/* 6. Contextual Micro-Badge (e.g. "View", "Explore") */}
      <div
        ref={textBadgeRef}
        className={`pointer-events-none fixed top-0 left-0 rounded-full border border-forest-border bg-[#151C16]/95 px-2.5 py-0.5 font-mono text-[10px] font-medium text-sage-primary shadow-xl backdrop-blur-md transition-all duration-200 ${
          cursorState === "text" && cursorText ? "opacity-100 scale-100" : "opacity-0 scale-90"
        }`}
      >
        {cursorText}
      </div>

      {/* 7. Click Feedback Ripple Rings */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="pointer-events-none fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-sage-primary/60 animate-ping opacity-70"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: 36,
            height: 36,
            animationDuration: "600ms",
          }}
        />
      ))}
    </div>
  );
}

export default CustomCursor;
