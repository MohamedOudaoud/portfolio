"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

/**
 * Loads Motion's DOM animation features once for the whole app, after the
 * page's first JavaScript (`m.*` components stay tiny and render their
 * initial state until then), and makes every animation honor the visitor's
 * reduced-motion setting: transforms are dropped, opacity fades remain.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
