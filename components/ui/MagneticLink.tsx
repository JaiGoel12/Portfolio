"use client";

import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useCallback, useRef, type ReactNode } from "react";

type Props = {
  href: string;
  className?: string;
  children: ReactNode;
  target?: string;
  rel?: string;
};

const spring = { stiffness: 260, damping: 20, mass: 0.4 };

export function MagneticLink({
  href,
  className,
  children,
  target,
  rel,
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  const move = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (reduce || !ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      x.set((e.clientX - cx) * 0.22);
      y.set((e.clientY - cy) * 0.22);
    },
    [x, y, reduce],
  );

  const leave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.a
      ref={ref}
      href={href}
      className={className}
      target={target}
      rel={rel}
      style={reduce ? undefined : { x: sx, y: sy }}
      onMouseMove={move}
      onMouseLeave={leave}
    >
      {children}
    </motion.a>
  );
}
