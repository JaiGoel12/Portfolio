"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { useCallback, useRef, type CSSProperties, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

const spring = { stiffness: 280, damping: 24, mass: 0.55 };

export function TiltCard({ children, className = "", style }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const xTilt = useMotionValue(0);
  const yTilt = useMotionValue(0);

  const rotateX = useSpring(xTilt, spring);
  const rotateY = useSpring(yTilt, spring);

  const glare = useMotionTemplate`radial-gradient(420px circle at ${mx}% ${my}%, rgba(255,255,255,0.14), transparent 52%)`;

  const onMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (reduce || !ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      mx.set(px * 100);
      my.set(py * 100);
      yTilt.set((px - 0.5) * 16);
      xTilt.set((0.5 - py) * 16);
    },
    [mx, my, xTilt, yTilt, reduce],
  );

  const onLeave = useCallback(() => {
    mx.set(50);
    my.set(45);
    xTilt.set(0);
    yTilt.set(0);
  }, [mx, my, xTilt, yTilt]);

  return (
    <motion.div
      ref={ref}
      className={`tilt-wrap ${className}`.trim()}
      style={{
        ...style,
        ...(reduce
          ? {}
          : {
              rotateX,
              rotateY,
              transformPerspective: 1100,
            }),
      }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <motion.div
        className="tilt-glare"
        style={reduce ? undefined : { background: glare }}
        aria-hidden
      />
      {children}
    </motion.div>
  );
}
