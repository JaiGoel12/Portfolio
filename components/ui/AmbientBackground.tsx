"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { ambientPointer } from "@/lib/ambientPointer";
import { WebGLFluidBackdrop } from "@/components/ui/WebGLFluidBackdrop";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  cool: boolean;
};

function rand(a: number, b: number) {
  return a + Math.random() * (b - a);
}

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const root = document.documentElement;
    let rafPtr = 0;
    const onPointer = (e: PointerEvent) => {
      if (rafPtr) return;
      rafPtr = requestAnimationFrame(() => {
        rafPtr = 0;
        const x = (e.clientX / Math.max(1, window.innerWidth)) * 100;
        const y = (e.clientY / Math.max(1, window.innerHeight)) * 100;
        root.style.setProperty("--ptr-x", `${x}%`);
        root.style.setProperty("--ptr-y", `${y}%`);
        ambientPointer.x = e.clientX / Math.max(1, window.innerWidth);
        ambientPointer.y = e.clientY / Math.max(1, window.innerHeight);
      });
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointer);
      cancelAnimationFrame(rafPtr);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const c = canvas;
    const tmp = c.getContext("2d");
    if (!tmp) return;
    let gpu: CanvasRenderingContext2D = tmp;

    const count = reduce ? 24 : 62;
    const linkDist = reduce ? 100 : 138;
    const speed = reduce ? 0.06 : 0.2;

    let w = 2;
    let h = 2;
    let dpr = 1;
    let raf = 0;
    let t = 0;
    const particles: Particle[] = [];

    function seed() {
      particles.length = 0;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: rand(0, w),
          y: rand(0, h),
          vx: rand(-speed, speed),
          vy: rand(-speed, speed),
          r: rand(0.55, 1.85),
          cool: Math.random() > 0.52,
        });
      }
    }

    function resize() {
      const rect = c.getBoundingClientRect();
      const nw = Math.max(2, rect.width);
      const nh = Math.max(2, rect.height);
      const ow = w;
      const oh = h;
      const sizeChanged = nw !== w || nh !== h;
      w = nw;
      h = nh;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = Math.floor(w * dpr);
      c.height = Math.floor(h * dpr);
      gpu.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particles.length === 0) {
        seed();
      } else if (sizeChanged && ow > 2 && oh > 2) {
        for (const p of particles) {
          p.x = (p.x / ow) * w;
          p.y = (p.y / oh) * h;
        }
      }
    }

    function tick() {
      if (w < 32 || h < 32) {
        resize();
        raf = requestAnimationFrame(tick);
        return;
      }
      t += reduce ? 0.007 : 0.014;
      gpu.clearRect(0, 0, w, h);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -24) p.x = w + 24;
        if (p.x > w + 24) p.x = -24;
        if (p.y < -24) p.y = h + 24;
        if (p.y > h + 24) p.y = -24;
      }

      const n = particles.length;
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < linkDist) {
            const fade = (1 - d / linkDist) * (reduce ? 0.14 : 0.22);
            gpu.beginPath();
            gpu.strokeStyle = `rgba(190, 180, 255, ${fade})`;
            gpu.lineWidth = 0.65;
            gpu.moveTo(a.x, a.y);
            gpu.lineTo(b.x, b.y);
            gpu.stroke();
          }
        }
      }

      for (const p of particles) {
        const pulse = 0.38 + Math.sin(t * 1.25 + p.x * 0.0018) * 0.2;
        gpu.beginPath();
        gpu.fillStyle = p.cool
          ? `rgba(130, 225, 210, ${pulse * 0.95})`
          : `rgba(210, 200, 255, ${pulse})`;
        gpu.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        gpu.fill();
      }

      const bx = w * 0.15 + Math.sin(t * 0.22) * 60;
      const by = h * 0.75 + Math.cos(t * 0.31) * 50;
      const g1 = gpu.createRadialGradient(bx, by, 0, bx, by, Math.max(w, h) * 0.42);
      g1.addColorStop(0, "rgba(79, 216, 190, 0.08)");
      g1.addColorStop(0.5, "rgba(139, 124, 255, 0.045)");
      g1.addColorStop(1, "rgba(0,0,0,0)");
      gpu.fillStyle = g1;
      gpu.fillRect(0, 0, w, h);

      const ox = w * 0.78 + Math.sin(t * 0.29) * 55;
      const oy = h * 0.12 + Math.cos(t * 0.24) * 40;
      const g2 = gpu.createRadialGradient(ox, oy, 0, ox, oy, Math.min(w, h) * 0.38);
      g2.addColorStop(0, "rgba(139, 124, 255, 0.09)");
      g2.addColorStop(1, "rgba(0,0,0,0)");
      gpu.fillStyle = g2;
      gpu.fillRect(0, 0, w, h);

      raf = requestAnimationFrame(tick);
    }

    const ro = new ResizeObserver(() => {
      resize();
    });
    ro.observe(c);
    resize();
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [reduce]);

  return (
    <div className="ambient-root" aria-hidden>
      <div className="ambient-base" />
      <WebGLFluidBackdrop reduceMotion={reduce} />
      <div className="ambient-mesh-layer" data-motion={reduce ? "off" : "on"} />
      <div className="ambient-iris" data-motion={reduce ? "off" : "on"} />
      <div className="ambient-rings" data-motion={reduce ? "off" : "on"}>
        <span className="ambient-ring ambient-ring--a" />
        <span className="ambient-ring ambient-ring--b" />
        <span className="ambient-ring ambient-ring--c" />
      </div>
      <canvas ref={canvasRef} className="ambient-canvas" />
      <div className="ambient-shader-grid" data-motion={reduce ? "off" : "on"} />
      <div className="ambient-pointer-glow" />
      <div className="ambient-vignette" />
    </div>
  );
}
