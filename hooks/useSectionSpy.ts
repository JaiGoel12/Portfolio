"use client";

import { useEffect, useState } from "react";

/**
 * Tracks which section id is most visible in the viewport (below nav).
 */
export function useSectionSpy(sectionIds: readonly string[]) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const scores = new Map<Element, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            scores.set(entry.target, entry.intersectionRatio);
          } else {
            scores.delete(entry.target);
          }
        }

        if (scores.size === 0) {
          setActiveId(null);
          return;
        }

        let bestEl: HTMLElement | null = null;
        let best = 0;
        for (const [el, ratio] of scores) {
          if (ratio > best) {
            best = ratio;
            bestEl = el as HTMLElement;
          }
        }
        setActiveId(bestEl?.id ?? null);
      },
      {
        root: null,
        rootMargin: "-14% 0px -42% 0px",
        threshold: [0, 0.05, 0.1, 0.2, 0.35, 0.5, 0.75, 1],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}
