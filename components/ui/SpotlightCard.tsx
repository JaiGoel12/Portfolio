"use client";

import {
  useCallback,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";

type Props = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export function SpotlightCard({
  children,
  className = "",
  style,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const move = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--sx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--sy", `${((e.clientY - r.top) / r.height) * 100}%`);
  }, []);

  const leave = useCallback(() => {
    ref.current?.style.removeProperty("--sx");
    ref.current?.style.removeProperty("--sy");
  }, []);

  return (
    <div
      ref={ref}
      className={`spotlight-card ${className}`.trim()}
      style={style}
      onPointerMove={move}
      onPointerLeave={leave}
    >
      {children}
    </div>
  );
}
