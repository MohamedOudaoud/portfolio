"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Seconds to wait once in view, to stagger siblings. */
  delay?: number;
  className?: string;
};

/**
 * Fades and lifts its content in the first time it scrolls into view.
 * The `data-reveal` attribute lets the `<noscript>` rule in the root layout
 * show the content when JavaScript is off.
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      // Any visible pixel counts (so very tall sections still trigger),
      // once it is a little above the bottom edge.
      viewport={{ once: true, amount: "some", margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </m.div>
  );
}
