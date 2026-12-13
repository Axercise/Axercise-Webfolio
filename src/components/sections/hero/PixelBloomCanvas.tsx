"use client";

import { useEffect, useRef } from "react";

interface PixelParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  shade: string;
  glow: number;
  hollow: boolean;
  stepTimer: number;
}

interface PixelBloomCanvasProps {
  pointer: { x: number; y: number; active: boolean };
  exploreHovered: boolean;
}

const GRID_SIZE = 8;
const MONO_SHADES = [
  "#ffffff",
  "#ededed",
  "#cccccc",
  "#9a9a9a",
  "#5a5a5a",
  "#181818",
];

export function PixelBloomCanvas({
  pointer,
  exploreHovered,
}: PixelBloomCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef(pointer);
  const exploreHoveredRef = useRef(exploreHovered);

  const startLoopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    pointerRef.current = pointer;
    exploreHoveredRef.current = exploreHovered;
    if (pointer.active) {
      startLoopRef.current?.();
    }
  }, [pointer, exploreHovered]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId: number | null = null;
    let lastTime = 0;

    // Smoothed cursor position for fluid tracking
    const smooth = { x: 0, y: 0, initialized: false };
    const prevPointer = { x: 0, y: 0 };
    let bloomOpacity = 0;
    let burstCooldown = 0;
    let shimmerTick = 0;

    const particles: PixelParticle[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const spawnBurst = (cx: number, cy: number, count: number, speedScale: number) => {
      for (let i = 0; i < count; i++) {
        // Digital quantized directions (8-way & 16-way Minecraft-like synthetic scatter)
        const sectors = 16;
        const sector = Math.floor(Math.random() * sectors);
        const angle = (sector / sectors) * Math.PI * 2 + (Math.random() - 0.5) * 0.14;
        const speed = (38 + Math.random() * 92) * speedScale;
        const sizeChoices = [3, 4, 5, 6, 8];
        const size = sizeChoices[Math.floor(Math.random() * sizeChoices.length)];
        const shade =
          MONO_SHADES[Math.floor(Math.random() * (MONO_SHADES.length - 1))];
        const isDarkContrast = Math.random() < 0.14;

        particles.push({
          x: cx + (Math.random() - 0.5) * 8,
          y: cy + (Math.random() - 0.5) * 8,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size,
          life: 0,
          maxLife: 0.42 + Math.random() * 0.48,
          shade: isDarkContrast ? "#111111" : shade,
          glow: isDarkContrast ? 0 : 6 + Math.random() * 10,
          hollow: Math.random() < 0.28,
          stepTimer: 0,
        });
      }

      // Cap total particles to stay lightweight
      if (particles.length > 90) {
        particles.splice(0, particles.length - 90);
      }
    };

    const drawPixelGridBloom = (
      cx: number,
      cy: number,
      intensity: number,
      tick: number
    ) => {
      if (intensity <= 0.01) return;

      const radius = exploreHoveredRef.current ? 112 : 94;
      const startCol = Math.max(0, Math.floor((cx - radius) / GRID_SIZE));
      const endCol = Math.min(
        Math.ceil(width / GRID_SIZE),
        Math.ceil((cx + radius) / GRID_SIZE)
      );
      const startRow = Math.max(0, Math.floor((cy - radius) / GRID_SIZE));
      const endRow = Math.min(
        Math.ceil(height / GRID_SIZE),
        Math.ceil((cy + radius) / GRID_SIZE)
      );

      // Soft ambient monochrome radial under-bloom
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, radius * 1.15);
      grad.addColorStop(0, `rgba(255, 255, 255, ${(0.22 * intensity).toFixed(3)})`);
      grad.addColorStop(0.45, `rgba(215, 215, 215, ${(0.09 * intensity).toFixed(3)})`);
      grad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(
        cx - radius * 1.2,
        cy - radius * 1.2,
        radius * 2.4,
        radius * 2.4
      );

      // Minecraft-style pixelated quantized bloom tiles
      for (let row = startRow; row <= endRow; row++) {
        for (let col = startCol; col <= endCol; col++) {
          const px = col * GRID_SIZE;
          const py = row * GRID_SIZE;
          const dx = px + GRID_SIZE * 0.5 - cx;
          const dy = py + GRID_SIZE * 0.5 - cy;
          // Mix Euclidean + Chebyshev distance for subtly blocky synthetic diamond/square feel
          const dist = Math.hypot(dx, dy) * 0.72 + Math.max(Math.abs(dx), Math.abs(dy)) * 0.28;
          if (dist > radius) continue;

          // Deterministic digital pixel flicker per cell
          const hash = Math.sin(col * 12.9898 + row * 78.233 + Math.floor(tick * 7) * 0.65) * 43758.5453;
          const noise = hash - Math.floor(hash);

          const falloff = 1 - dist / radius;
          // Quantize brightness into stepped pixel bands
          const stepped = Math.floor(falloff * falloff * 5) / 5;
          if (stepped <= 0 && noise < 0.72) continue;

          const alpha = Math.min(
            0.34,
            (stepped * 0.28 + (noise > 0.84 ? falloff * 0.14 : 0)) * intensity
          );
          if (alpha < 0.015) continue;

          // Alternate crisp white and light-silver/dark-checker pixels for B&W voxel texture
          const isDarkPixel = (col + row) % 5 === 0 && noise > 0.78;
          ctx.fillStyle = isDarkPixel
            ? `rgba(0, 0, 0, ${(alpha * 1.4).toFixed(3)})`
            : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.fillRect(px + 1, py + 1, GRID_SIZE - 2, GRID_SIZE - 2);
        }
      }
    };

    const tickFrame = (now: number) => {
      const dt = Math.min(0.05, lastTime ? (now - lastTime) / 1000 : 0.016);
      lastTime = now;
      shimmerTick += dt;

      const p = pointerRef.current;

      if (p.active) {
        if (!smooth.initialized) {
          smooth.x = p.x;
          smooth.y = p.y;
          prevPointer.x = p.x;
          prevPointer.y = p.y;
          smooth.initialized = true;
          // Initial entry pixel burst
          spawnBurst(p.x, p.y, 10, 1.0);
        } else {
          // Smooth exponential interpolation tracking the cursor
          const lerp = 1 - Math.exp(-16 * dt);
          smooth.x += (p.x - smooth.x) * lerp;
          smooth.y += (p.y - smooth.y) * lerp;
        }

        bloomOpacity = Math.min(1, bloomOpacity + dt * 5.5);

        const moveDist = Math.hypot(p.x - prevPointer.x, p.y - prevPointer.y);
        prevPointer.x = p.x;
        prevPointer.y = p.y;

        burstCooldown -= dt;
        if (moveDist > 5 && burstCooldown <= 0) {
          const count = Math.min(6, Math.max(2, Math.floor(moveDist / 7)));
          spawnBurst(smooth.x, smooth.y, count, Math.min(1.45, 0.8 + moveDist / 35));
          burstCooldown = 0.045;
        } else if (burstCooldown <= -0.18) {
          // Gentle synthetic radial pulse bursts even while hovering calmly
          spawnBurst(smooth.x, smooth.y, 3, 0.75);
          burstCooldown = 0.14;
        }
      } else {
        bloomOpacity = Math.max(0, bloomOpacity - dt * 3.8);
        if (bloomOpacity === 0) {
          smooth.initialized = false;
        }
      }

      ctx.clearRect(0, 0, width, height);

      // 1. Draw monochrome pixelated bloom tracking the cursor
      if (bloomOpacity > 0.005) {
        drawPixelGridBloom(smooth.x, smooth.y, bloomOpacity, shimmerTick);
      }

      // 2. Update & draw radial pixel burst particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.life += dt;
        if (pt.life >= pt.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        const progress = pt.life / pt.maxLife;
        // Smooth deceleration (fast burst outward -> calm synthetic drift)
        const drag = Math.exp(-4.2 * dt);
        pt.vx *= drag;
        pt.vy *= drag;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;

        // Quantize rendered position onto a 2px pixel grid for crisp Minecraft feel
        const rx = Math.round(pt.x / 2) * 2;
        const ry = Math.round(pt.y / 2) * 2;

        // Fade in quickly then smoothly fade out
        const alpha =
          progress < 0.15
            ? progress / 0.15
            : Math.pow(1 - (progress - 0.15) / 0.85, 1.5);
        // Slightly step down pixel block size near end of life
        const currentSize =
          progress > 0.72 ? Math.max(2, Math.round(pt.size * 0.65)) : pt.size;

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(0.92, alpha * 0.88));
        if (pt.glow > 0) {
          ctx.shadowColor = "rgba(255, 255, 255, 0.85)";
          ctx.shadowBlur = pt.glow * (1 - progress * 0.5);
        }

        if (pt.hollow) {
          ctx.strokeStyle = pt.shade;
          ctx.lineWidth = 1.25;
          ctx.strokeRect(
            rx - currentSize / 2,
            ry - currentSize / 2,
            currentSize,
            currentSize
          );
        } else {
          ctx.fillStyle = pt.shade;
          ctx.fillRect(
            rx - currentSize / 2,
            ry - currentSize / 2,
            currentSize,
            currentSize
          );
        }
        ctx.restore();
      }

      // Stop animation loop cleanly when mouse left and all bloom/particles finished
      if (p.active || bloomOpacity > 0.005 || particles.length > 0) {
        rafId = requestAnimationFrame(tickFrame);
      } else {
        rafId = null;
        lastTime = 0;
      }
    };

    const startLoop = () => {
      if (rafId === null) {
        lastTime = 0;
        rafId = requestAnimationFrame(tickFrame);
      }
    };

    startLoopRef.current = startLoop;
    if (pointerRef.current.active) {
      startLoop();
    }

    return () => {
      ro.disconnect();
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      startLoopRef.current = null;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full rounded-[10px]"
    />
  );
}
