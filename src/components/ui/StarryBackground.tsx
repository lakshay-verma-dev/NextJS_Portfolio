"use client";

import React, { useEffect, useRef } from "react";

interface Star3D {
  x: number; // 3D space X (-width to width)
  y: number; // 3D space Y (-height to height)
  z: number; // 3D depth (30 to 1600)
  baseRadius: number;
  colorRgb: string;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  vx: number;
  vy: number;
  vz: number;
  isProminent: boolean;
  isConstellation: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  opacity: number;
  active: boolean;
}

interface StardustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  maxLife: number;
  life: number;
  radius: number;
  colorRgb: string;
}

export default function StarryBackground() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Mouse coordinates (interpolated for smooth 3D fluid movement)
    let targetMouseX = width / 2;
    let targetMouseY = height / 2;
    let currentMouseX = width / 2;
    let currentMouseY = height / 2;
    let mouseSpeed = 0;

    // 3D wrapper rotation angles (degrees)
    let currentRotX = 0;
    let currentRotY = 0;
    let currentTransX = 0;
    let currentTransY = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      initStars();
    };

    // Color palette strictly adhering to Black & Forest Green aesthetic
    const starColors = [
      "241, 242, 236", // Off-white core (#F1F2EC)
      "241, 242, 236", // High-luminescence starlight
      "235, 235, 216", // Warm light cream (#EBEBD8)
      "155, 166, 133", // Sage green starlight (#9BA685)
      "163, 181, 139", // Light forest tint
      "180, 195, 160", // Subtle celestial sage
    ];

    let stars: Star3D[] = [];
    const shootingStars: ShootingStar[] = [];
    const stardustParticles: StardustParticle[] = [];

    const initStars = () => {
      // Enhanced density: 180 to 420 stars based on viewport
      const count = Math.min(
        Math.max(Math.floor((width * height) / 3200), 180),
        420,
      );

      stars = [];
      for (let i = 0; i < count; i++) {
        const depthRandom = Math.random();
        let z = Math.random() * 1100 + 120;
        let baseRadius = Math.random() * 0.8 + 0.55;
        let isProminent = false;
        let isConstellation = false;

        if (depthRandom > 0.86) {
          // Foreground prominent star with halo & diffraction spikes
          z = Math.random() * 260 + 40; // Super close to camera for dramatic 3D parallax
          baseRadius = Math.random() * 1.1 + 1.9;
          isProminent = true;
          isConstellation = Math.random() > 0.3;
        } else if (depthRandom > 0.55) {
          // Mid-ground stars
          z = Math.random() * 550 + 260;
          baseRadius = Math.random() * 0.7 + 0.95;
          isConstellation = Math.random() > 0.5;
        }

        // Coordinates centered around (0, 0, 0)
        const x = (Math.random() - 0.5) * width * 2.0;
        const y = (Math.random() - 0.5) * height * 2.0;

        stars.push({
          x,
          y,
          z,
          baseRadius,
          colorRgb: starColors[Math.floor(Math.random() * starColors.length)],
          baseAlpha: Math.random() * 0.45 + 0.35,
          twinkleSpeed: Math.random() * 0.035 + 0.014,
          twinklePhase: Math.random() * Math.PI * 2,
          vx: (Math.random() - 0.5) * 0.09,
          vy: (Math.random() - 0.5) * 0.09,
          vz: (Math.random() - 0.5) * 0.18,
          isProminent,
          isConstellation,
        });
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // Shooting star spawn timer
    let nextShootingStarTime = Date.now() + 2000 + Math.random() * 3000;

    const spawnShootingStar = () => {
      if (prefersReducedMotion) return;
      const startX = Math.random() * (width * 0.9) + width * 0.05;
      const startY = Math.random() * (height * 0.4);
      const angle = (Math.random() * 25 + 32) * (Math.PI / 180);

      shootingStars.push({
        x: startX,
        y: startY,
        length: Math.random() * 110 + 80,
        speed: Math.random() * 10 + 17,
        angle,
        opacity: 1,
        active: true,
      });

      nextShootingStarTime = Date.now() + 3500 + Math.random() * 5500;
    };

    let tick = 0;
    const fov = 720; // Enhanced 3D perspective field of view

    const render = () => {
      tick++;

      // 1. Calculate mouse speed & smooth interpolation
      const prevX = currentMouseX;
      const prevY = currentMouseY;

      currentMouseX += (targetMouseX - currentMouseX) * 0.06;
      currentMouseY += (targetMouseY - currentMouseY) * 0.06;

      const deltaX = currentMouseX - prevX;
      const deltaY = currentMouseY - prevY;
      mouseSpeed = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

      // Spawn stardust kinetic trail particles along cursor path
      if (!prefersReducedMotion && mouseSpeed > 1.2 && stardustParticles.length < 50) {
        const spawnCount = Math.min(Math.floor(mouseSpeed / 3) + 1, 3);
        for (let k = 0; k < spawnCount; k++) {
          const spread = Math.random() * 8 - 4;
          stardustParticles.push({
            x: currentMouseX + spread,
            y: currentMouseY + spread,
            vx: -deltaX * 0.15 + (Math.random() - 0.5) * 0.8,
            vy: -deltaY * 0.15 + (Math.random() - 0.5) * 0.8,
            alpha: Math.random() * 0.5 + 0.4,
            maxLife: Math.floor(Math.random() * 18 + 18),
            life: 0,
            radius: Math.random() * 1.4 + 0.6,
            colorRgb: Math.random() > 0.4 ? "241, 242, 236" : "155, 166, 133",
          });
        }
      }

      const normX = (currentMouseX / width - 0.5) * 2; // -1 to 1
      const normY = (currentMouseY / height - 0.5) * 2; // -1 to 1

      // 2. Continuous Organic 3D Floating Drift
      const ambientPitch = prefersReducedMotion
        ? 0
        : Math.sin(tick * 0.007) * 2.2;
      const ambientYaw = prefersReducedMotion
        ? 0
        : Math.cos(tick * 0.005) * 2.6;
      const ambientRoll = prefersReducedMotion
        ? 0
        : Math.sin(tick * 0.006) * 1.4;
      const ambientZ = prefersReducedMotion
        ? 0
        : Math.sin(tick * 0.009) * 16;

      // 3. Dynamic 3D Perspective Tilt on Background Wrapper
      // Enhanced range for strong, cinematic 3D tilt
      const targetRotX = prefersReducedMotion ? 0 : -normY * 10.5; // Pitch: up/down
      const targetRotY = prefersReducedMotion ? 0 : normX * 13.5; // Yaw: left/right
      const targetTransX = prefersReducedMotion ? 0 : normX * -26;
      const targetTransY = prefersReducedMotion ? 0 : normY * -26;

      currentRotX += (targetRotX - currentRotX) * 0.065;
      currentRotY += (targetRotY - currentRotY) * 0.065;
      currentTransX += (targetTransX - currentTransX) * 0.065;
      currentTransY += (targetTransY - currentTransY) * 0.065;

      const totalPitch = currentRotX + ambientPitch;
      const totalYaw = currentRotY + ambientYaw;
      const totalRoll = ambientRoll + normX * normY * 2.8;

      // Apply 3D hardware-accelerated transform to the background wrapper
      if (wrapper) {
        wrapper.style.transform = `perspective(1200px) translate3d(${currentTransX}px, ${currentTransY}px, ${ambientZ}px) rotateX(${totalPitch}deg) rotateY(${totalYaw}deg) rotateZ(${totalRoll}deg)`;
      }

      // Update interactive 3D spotlight halo on cursor
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${currentMouseX}px, ${currentMouseY}px, 50px)`;
      }

      // 4. Render Stars in True 3D Perspective Projection
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Camera 3D angles in radians for star rotation matrix
      const camPitch = (totalPitch * Math.PI) / 180 * 0.65;
      const camYaw = (totalYaw * Math.PI) / 180 * 0.65;

      const cosPitch = Math.cos(camPitch);
      const sinPitch = Math.sin(camPitch);
      const cosYaw = Math.cos(camYaw);
      const sinYaw = Math.sin(camYaw);

      interface ProjectedStar {
        screenX: number;
        screenY: number;
        radius: number;
        alpha: number;
        colorRgb: string;
        isConstellation: boolean;
        isProminent: boolean;
        distToCursor: number;
        depthZ: number;
        scale: number;
      }

      const projectedStars: ProjectedStar[] = [];
      const cursorInteractRadius = 210;

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];

        // Ambient micro-drift in 3D
        if (!prefersReducedMotion) {
          star.x += star.vx;
          star.y += star.vy;
          star.z += star.vz;

          const boundX = width * 1.0;
          const boundY = height * 1.0;

          if (star.x < -boundX) star.x = boundX;
          if (star.x > boundX) star.x = -boundX;
          if (star.y < -boundY) star.y = boundY;
          if (star.y > boundY) star.y = -boundY;
          if (star.z < 30) star.z = 1200;
          if (star.z > 1200) star.z = 30;
        }

        // 3D Rotation Matrix: Rotate around Y (Yaw)
        const rx1 = star.x * cosYaw - star.z * sinYaw;
        const rz1 = star.z * cosYaw + star.x * sinYaw;

        // Rotate around X (Pitch)
        const ry1 = star.y * cosPitch - rz1 * sinPitch;
        const rz2 = rz1 * cosPitch + star.y * sinPitch;

        // 3D Perspective Projection onto 2D Screen
        const depth = rz2 + fov;
        if (depth <= 10) continue; // Behind camera plane

        const scale = fov / depth;
        let screenX = width / 2 + rx1 * scale;
        let screenY = height / 2 + ry1 * scale;
        const screenRadius = Math.max(star.baseRadius * scale, 0.45);

        // Sinusoidal twinkle
        const twinkle = Math.sin(tick * star.twinkleSpeed + star.twinklePhase);
        let alpha = Math.min(
          Math.max(star.baseAlpha + twinkle * 0.32, 0.15),
          0.98,
        );

        // Enhanced 3D Gravitational Warp & Luminosity Field near cursor
        const dx = screenX - currentMouseX;
        const dy = screenY - currentMouseY;
        const distToCursor = Math.sqrt(dx * dx + dy * dy);

        if (distToCursor < cursorInteractRadius && distToCursor > 1) {
          // Gravitational lensing curvature: curves stars in 3D around cursor vector
          const warpFactor = 1 - distToCursor / cursorInteractRadius;
          const warpForce = warpFactor * 16 * Math.min(scale, 1.6);
          screenX += (dx / distToCursor) * warpForce;
          screenY += (dy / distToCursor) * warpForce;

          // Luminosity amplification: stars brightly ignite near cursor
          alpha = Math.min(1, alpha + warpFactor * 0.65);
        }

        projectedStars.push({
          screenX,
          screenY,
          radius: screenRadius,
          alpha,
          colorRgb: star.colorRgb,
          isConstellation: star.isConstellation,
          isProminent: star.isProminent,
          distToCursor,
          depthZ: depth,
          scale,
        });
      }

      // 5. Draw Constellations (including dynamic cursor-awakened web)
      const constellationStars = projectedStars.filter(
        (s) => s.isConstellation || s.distToCursor < 175,
      );
      const maxDist = 125;

      for (let i = 0; i < constellationStars.length; i++) {
        const s1 = constellationStars[i];

        for (let j = i + 1; j < constellationStars.length; j++) {
          const s2 = constellationStars[j];
          const dx = s1.screenX - s2.screenX;
          const dy = s1.screenY - s2.screenY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDist) {
            // Enhanced alpha if close to cursor
            const cursorBoost =
              s1.distToCursor < 175 && s2.distToCursor < 175
                ? (1 - Math.max(s1.distToCursor, s2.distToCursor) / 175) * 0.28
                : 0;

            const lineAlpha = (1 - dist / maxDist) * 0.13 + cursorBoost;

            ctx.beginPath();
            ctx.moveTo(s1.screenX, s1.screenY);
            ctx.lineTo(s2.screenX, s2.screenY);
            ctx.strokeStyle = `rgba(155, 166, 133, ${lineAlpha})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      // 6. Magnetic Cursor Celestial Compass Beams (connects cursor directly to 3 closest stars)
      if (!prefersReducedMotion) {
        const nearbyToCursor = [...projectedStars]
          .filter((s) => s.distToCursor < 185)
          .sort((a, b) => a.distToCursor - b.distToCursor)
          .slice(0, 3);

        for (let i = 0; i < nearbyToCursor.length; i++) {
          const target = nearbyToCursor[i];
          const beamAlpha = (1 - target.distToCursor / 185) * 0.24;

          const beamGrad = ctx.createLinearGradient(
            currentMouseX,
            currentMouseY,
            target.screenX,
            target.screenY,
          );
          beamGrad.addColorStop(0, `rgba(155, 166, 133, ${beamAlpha * 0.6})`);
          beamGrad.addColorStop(1, `rgba(241, 242, 236, ${beamAlpha})`);

          ctx.beginPath();
          ctx.moveTo(currentMouseX, currentMouseY);
          ctx.lineTo(target.screenX, target.screenY);
          ctx.strokeStyle = beamGrad;
          ctx.lineWidth = 0.8;
          ctx.stroke();

          // Small pulse ring at target star
          ctx.beginPath();
          ctx.arc(target.screenX, target.screenY, target.radius + 2, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(241, 242, 236, ${beamAlpha * 0.8})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }

      // 7. Draw Kinetic Stardust Trail Particles (emitted behind cursor)
      for (let i = stardustParticles.length - 1; i >= 0; i--) {
        const p = stardustParticles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.02;

        if (p.alpha <= 0 || p.life >= p.maxLife) {
          stardustParticles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.colorRgb}, ${p.alpha})`;
        ctx.shadowColor = `rgba(${p.colorRgb}, 0.5)`;
        ctx.shadowBlur = 4;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // 8. Draw Star Bodies & Halos in 3D Depth
      for (let i = 0; i < projectedStars.length; i++) {
        const star = projectedStars[i];

        // Prominent stars have radial halo and 4-point twinkle spikes
        if (star.isProminent || star.radius > 1.8) {
          const glowGrad = ctx.createRadialGradient(
            star.screenX,
            star.screenY,
            0,
            star.screenX,
            star.screenY,
            star.radius * 4.0,
          );
          glowGrad.addColorStop(0, `rgba(${star.colorRgb}, ${star.alpha * 0.5})`);
          glowGrad.addColorStop(0.5, `rgba(155, 166, 133, ${star.alpha * 0.22})`);
          glowGrad.addColorStop(1, "rgba(99, 117, 69, 0)");

          ctx.beginPath();
          ctx.arc(star.screenX, star.screenY, star.radius * 4.0, 0, Math.PI * 2);
          ctx.fillStyle = glowGrad;
          ctx.fill();

          // 4-point subtle twinkle diffraction spikes on luminous stars
          if (star.alpha > 0.62) {
            const spikeLen = star.radius * 3.6;
            const spikeAlpha = (star.alpha - 0.62) * 0.55;
            ctx.strokeStyle = `rgba(241, 242, 236, ${spikeAlpha})`;
            ctx.lineWidth = 0.7;

            ctx.beginPath();
            ctx.moveTo(star.screenX - spikeLen, star.screenY);
            ctx.lineTo(star.screenX + spikeLen, star.screenY);
            ctx.moveTo(star.screenX, star.screenY - spikeLen);
            ctx.lineTo(star.screenX, star.screenY + spikeLen);
            ctx.stroke();
          }
        }

        // Star core
        ctx.beginPath();
        ctx.arc(star.screenX, star.screenY, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.colorRgb}, ${star.alpha})`;
        ctx.fill();
      }

      // 9. Draw & update shooting stars in 3D
      if (Date.now() > nextShootingStarTime) {
        spawnShootingStar();
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        if (!s.active) {
          shootingStars.splice(i, 1);
          continue;
        }

        const tailX = s.x - Math.cos(s.angle) * s.length;
        const tailY = s.y - Math.sin(s.angle) * s.length;

        const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
        grad.addColorStop(0, "rgba(155, 166, 133, 0)");
        grad.addColorStop(0.65, `rgba(155, 166, 133, ${s.opacity * 0.45})`);
        grad.addColorStop(1, `rgba(241, 242, 236, ${s.opacity * 0.95})`);

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(s.x, s.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Glowing head
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(241, 242, 236, ${s.opacity})`;
        ctx.fill();

        // Update position
        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        s.opacity -= 0.016;

        if (s.opacity <= 0 || s.x > width + 100 || s.y > height + 100) {
          s.active = false;
        }
      }

      ctx.restore();
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden [perspective:1200px]"
    >
      {/* 3D Moving Background Stage (preserve-3d, oversized to allow full 3D pitch/yaw without edge clipping) */}
      <div
        ref={wrapperRef}
        className="preserve-3d absolute -top-[6%] -left-[6%] h-[112%] w-[112%] transition-transform duration-75 ease-out will-change-transform"
      >
        {/* Layer 1 (Depth -160px): Deep Space Black foundation */}
        <div
          className="absolute inset-0 bg-[#090B09]"
          style={{ transform: "translateZ(-160px)" }}
        />

        {/* Layer 2 (Depth -90px): Deep Space Forest & Olive Cosmic Nebulae */}
        <div
          className="absolute -top-[12%] -left-[12%] h-[850px] w-[850px] rounded-full bg-[radial-gradient(circle_at_center,rgba(69,82,48,0.16),transparent_70%)] blur-3xl"
          style={{ transform: "translateZ(-100px)" }}
        />
        <div
          className="absolute top-[32%] -right-[18%] h-[950px] w-[950px] rounded-full bg-[radial-gradient(circle_at_center,rgba(99,117,69,0.13),transparent_70%)] blur-3xl"
          style={{ transform: "translateZ(-80px)" }}
        />
        <div
          className="absolute -bottom-[22%] left-[12%] h-[900px] w-[900px] rounded-full bg-[radial-gradient(circle_at_center,rgba(69,82,48,0.14),transparent_70%)] blur-3xl"
          style={{ transform: "translateZ(-90px)" }}
        />
        <div
          className="absolute top-[68%] right-[22%] h-[700px] w-[700px] rounded-full bg-[radial-gradient(circle_at_center,rgba(99,117,69,0.10),transparent_70%)] blur-3xl"
          style={{ transform: "translateZ(-70px)" }}
        />

        {/* Layer 3 (Depth -35px): Celestial coordinate stardust grid */}
        <div
          className="forest-grid-pattern absolute inset-0 opacity-25"
          style={{ transform: "translateZ(-35px)" }}
        />

        {/* Layer 4 (Depth 0px): Full 3D Starry Sky Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 block"
          style={{ transform: "translateZ(0px)" }}
        />

        {/* Layer 5 (Depth +50px): Interactive 3D Cursor Celestial Spotlight Halo */}
        <div
          ref={spotlightRef}
          className="pointer-events-none absolute -top-40 -left-40 h-80 w-80 rounded-full bg-[radial-gradient(circle_at_center,rgba(99,117,69,0.18),rgba(155,166,133,0.08)_40%,transparent_70%)] blur-2xl will-change-transform"
        />
      </div>
    </div>
  );
}
