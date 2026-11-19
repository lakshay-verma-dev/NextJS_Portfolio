"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

export function Hero3DVisual() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setHasWebGL(false);
      return;
    }

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Golden ratio for icosahedron vertices
    const phi = (1 + Math.sqrt(5)) / 2;
    const baseVertices: Point3D[] = [
      { x: -1, y: phi, z: 0 },
      { x: 1, y: phi, z: 0 },
      { x: -1, y: -phi, z: 0 },
      { x: 1, y: -phi, z: 0 },
      { x: 0, y: -1, z: phi },
      { x: 0, y: 1, z: phi },
      { x: 0, y: -1, z: -phi },
      { x: 0, y: 1, z: -phi },
      { x: phi, y: 0, z: -1 },
      { x: phi, y: 0, z: 1 },
      { x: -phi, y: 0, z: -1 },
      { x: -phi, y: 0, z: 1 },
    ];

    // Normalize vertices to unit sphere
    const icosahedronVertices = baseVertices.map((v) => {
      const len = Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
      return { x: v.x / len, y: v.y / len, z: v.z / len };
    });

    // Triangular faces of the icosahedron (20 faces)
    const faces = [
      [0, 11, 5],
      [0, 5, 1],
      [0, 1, 7],
      [0, 7, 10],
      [0, 10, 11],
      [1, 5, 9],
      [5, 11, 4],
      [11, 10, 2],
      [10, 7, 6],
      [7, 1, 8],
      [3, 9, 4],
      [3, 4, 2],
      [3, 2, 6],
      [3, 6, 8],
      [3, 8, 9],
      [4, 9, 5],
      [2, 4, 11],
      [6, 2, 10],
      [8, 6, 7],
      [9, 8, 1],
    ];

    // Orbiting particle filaments
    const particleCount = 28;
    const particles = Array.from({ length: particleCount }, (_, i) => {
      const theta = (i / particleCount) * Math.PI * 2;
      const speed = 0.008 + (i % 3) * 0.004;
      const radius = 1.35 + (i % 4) * 0.18;
      const tilt = ((i % 5) - 2) * 0.35;
      return { theta, speed, radius, tilt, size: 1.5 + (i % 3) };
    });

    // Rotation angles and mouse damping
    let rotX = 0.35;
    let rotY = 0.45;
    let targetRotX = 0.35;
    let targetRotY = 0.45;
    let mouseX = 0;
    let mouseY = 0;

    const handleResize = () => {
      if (!containerRef.current || !canvas) return;
      const rect = containerRef.current.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseX = (e.clientX - rect.left) / rect.width - 0.5;
      mouseY = (e.clientY - rect.top) / rect.height - 0.5;
      targetRotX = mouseY * 1.2;
      targetRotY = mouseX * 1.8;
    };

    const handleMouseLeave = () => {
      targetRotX = 0.2;
      targetRotY = 0.4;
    };

    window.addEventListener("resize", handleResize);
    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      container.addEventListener("mouseleave", handleMouseLeave);
    }
    handleResize();

    // 3D rotation matrix helper
    const rotatePoint = (
      p: Point3D,
      ax: number,
      ay: number,
      az: number,
    ): Point3D => {
      // Rotate around X
      const y1 = p.y * Math.cos(ax) - p.z * Math.sin(ax);
      const z1 = p.y * Math.sin(ax) + p.z * Math.cos(ax);
      const x1 = p.x;

      // Rotate around Y
      const x2 = x1 * Math.cos(ay) + z1 * Math.sin(ay);
      const z2 = -x1 * Math.sin(ay) + z1 * Math.cos(ay);
      const y2 = y1;

      // Rotate around Z
      const x3 = x2 * Math.cos(az) - y2 * Math.sin(az);
      const y3 = x2 * Math.sin(az) + y2 * Math.cos(az);
      const z3 = z2;

      return { x: x3, y: y3, z: z3 };
    };

    // Project 3D point to 2D screen coordinates
    const project = (p: Point3D, scale: number, cx: number, cy: number) => {
      const cameraDistance = 3.2;
      const perspective = cameraDistance / (cameraDistance - p.z);
      return {
        x: cx + p.x * scale * perspective,
        y: cy + p.y * scale * perspective,
        z: p.z,
        scale: perspective,
      };
    };

    let autoAngle = 0;

    const render = () => {
      if (!ctx || width === 0 || height === 0) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const baseScale = Math.min(width, height) * 0.32;

      // Smooth damping towards mouse targets
      if (!prefersReducedMotion) {
        autoAngle += 0.007;
      }
      rotX += (targetRotX - rotX) * 0.06;
      rotY += (targetRotY - rotY) * 0.06;

      const currentAngleX = rotX + Math.sin(autoAngle * 0.5) * 0.12;
      const currentAngleY = rotY + autoAngle;
      const currentAngleZ = Math.cos(autoAngle * 0.3) * 0.08;

      // Transform vertices
      const transformedVertices = icosahedronVertices.map((v) =>
        rotatePoint(v, currentAngleX, currentAngleY, currentAngleZ),
      );

      // Light source vector for shading
      const lightDir = { x: 0.577, y: -0.577, z: 0.577 };

      // Calculate face normals, depth, and lighting
      const faceData = faces.map((indices, idx) => {
        const v0 = transformedVertices[indices[0]];
        const v1 = transformedVertices[indices[1]];
        const v2 = transformedVertices[indices[2]];

        // Cross product for normal
        const ax = v1.x - v0.x;
        const ay = v1.y - v0.y;
        const az = v1.z - v0.z;
        const bx = v2.x - v0.x;
        const by = v2.y - v0.y;
        const bz = v2.z - v0.z;

        const nx = ay * bz - az * by;
        const ny = az * bx - ax * bz;
        const nz = ax * by - ay * bx;
        const nlen = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;

        const normX = nx / nlen;
        const normY = ny / nlen;
        const normZ = nz / nlen;

        // Diffuse lighting intensity
        const dot = Math.max(
          0,
          normX * lightDir.x + normY * lightDir.y + normZ * lightDir.z,
        );
        const avgZ = (v0.z + v1.z + v2.z) / 3;

        return {
          indices,
          avgZ,
          normalZ: normZ,
          dot,
          idx,
        };
      });

      // Sort faces back to front (Painter's algorithm)
      faceData.sort((a, b) => a.avgZ - b.avgZ);

      // Draw background ambient glow
      const radialGlow = ctx.createRadialGradient(
        cx,
        cy,
        20,
        cx,
        cy,
        baseScale * 1.6,
      );
      radialGlow.addColorStop(0, "rgba(99, 117, 69, 0.1)");
      radialGlow.addColorStop(0.5, "rgba(69, 82, 48, 0.04)");
      radialGlow.addColorStop(1, "transparent");
      ctx.fillStyle = radialGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, baseScale * 1.6, 0, Math.PI * 2);
      ctx.fill();

      // Draw inner glowing core
      const innerCoreScale = baseScale * 0.42;
      const corePulse = 1 + Math.sin(autoAngle * 2) * 0.06;
      const coreGradient = ctx.createRadialGradient(
        cx,
        cy,
        4,
        cx,
        cy,
        innerCoreScale * corePulse,
      );
      coreGradient.addColorStop(0, "rgba(241, 242, 236, 0.85)");
      coreGradient.addColorStop(0.3, "rgba(155, 166, 133, 0.65)");
      coreGradient.addColorStop(0.7, "rgba(99, 117, 69, 0.2)");
      coreGradient.addColorStop(1, "transparent");
      ctx.fillStyle = coreGradient;
      ctx.beginPath();
      ctx.arc(cx, cy, innerCoreScale * corePulse, 0, Math.PI * 2);
      ctx.fill();

      // Render faces with dark green translucent glass effect
      faceData.forEach((face) => {
        const p0 = project(
          transformedVertices[face.indices[0]],
          baseScale,
          cx,
          cy,
        );
        const p1 = project(
          transformedVertices[face.indices[1]],
          baseScale,
          cx,
          cy,
        );
        const p2 = project(
          transformedVertices[face.indices[2]],
          baseScale,
          cx,
          cy,
        );

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.closePath();

        // Shading: front-facing gets brighter sage highlights, back gets deep forest shadows
        const isFront = face.normalZ > 0;
        const alpha = isFront ? 0.22 + face.dot * 0.28 : 0.08 + face.dot * 0.08;

        if (isFront) {
          ctx.fillStyle = `rgba(155, 166, 133, ${alpha})`;
        } else {
          ctx.fillStyle = `rgba(21, 28, 22, ${alpha})`;
        }
        ctx.fill();

        // Wireframe edges with green accent
        ctx.strokeStyle = isFront
          ? `rgba(155, 166, 133, ${0.35 + face.dot * 0.4})`
          : "rgba(41, 51, 41, 0.35)";
        ctx.lineWidth = isFront ? 1.4 : 0.8;
        ctx.stroke();
      });

      // Render vertex highlight nodes
      transformedVertices.forEach((v) => {
        const p = project(v, baseScale, cx, cy);
        const isFront = v.z > 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, isFront ? 3.5 : 2, 0, Math.PI * 2);
        ctx.fillStyle = isFront ? "#F1F2EC" : "rgba(155, 166, 133, 0.4)";
        ctx.fill();

        if (isFront) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 6.5, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(155, 166, 133, 0.45)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      // Render orbiting orbital filaments
      particles.forEach((pt) => {
        if (!prefersReducedMotion) {
          pt.theta += pt.speed;
        }

        const rawPt: Point3D = {
          x: Math.cos(pt.theta) * pt.radius,
          y: Math.sin(pt.theta) * pt.radius * Math.cos(pt.tilt),
          z: Math.sin(pt.theta) * pt.radius * Math.sin(pt.tilt),
        };

        const rotated = rotatePoint(
          rawPt,
          currentAngleX * 0.6,
          currentAngleY * 0.8,
          0,
        );
        const proj = project(rotated, baseScale, cx, cy);

        const ptAlpha = (rotated.z + 1.5) / 3;
        ctx.beginPath();
        ctx.arc(
          proj.x,
          proj.y,
          pt.size * Math.max(0.6, proj.scale * 0.8),
          0,
          Math.PI * 2,
        );
        ctx.fillStyle = `rgba(155, 166, 133, ${Math.max(0.2, Math.min(0.9, ptAlpha))})`;
        ctx.fill();
      });

      ctx.restore();
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseleave", handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative flex h-[380px] w-full max-w-[480px] items-center justify-center sm:h-[440px] md:h-[500px]"
      aria-label="Interactive 3D Geometric Structure"
    >
      {/* Decorative ambient boundary glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle_at_center,rgba(99,117,69,0.08),transparent_65%)] blur-2xl" />

      {hasWebGL ? (
        <canvas
          ref={canvasRef}
          className="relative z-10 block cursor-grab active:cursor-grabbing"
        />
      ) : (
        /* Graceful SVG fallback */
        <div className="relative flex h-full w-full items-center justify-center">
          <svg
            className="h-72 w-72 animate-spin-slow text-sage-primary opacity-60"
            viewBox="0 0 100 100"
            fill="none"
          >
            <polygon
              points="50,10 90,80 10,80"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="rgba(99,117,69,0.1)"
            />
            <polygon
              points="50,90 90,20 10,20"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="rgba(155,166,133,0.06)"
            />
          </svg>
        </div>
      )}

      {/* Interactive cue badge */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0.7 }}
        transition={{ duration: 0.3 }}
        className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-forest-border bg-[#090B09]/85 px-3 py-1 font-mono text-[11px] text-content-secondary backdrop-blur-md"
      >
        <span>Interactive 3D Geometry • Drag / Hover</span>
      </motion.div>
    </div>
  );
}
