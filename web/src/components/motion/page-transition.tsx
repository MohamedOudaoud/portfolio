import { type ReactNode, ViewTransition } from "react";

/**
 * Directional slide between pages, driven by the `transitionTypes` of the link
 * that started the navigation (`nav-forward` into a case study, `nav-back` out
 * of it). Anything else (refreshes, browser back/forward) swaps instantly.
 * The animations live in globals.css. Put this in each page, not a layout:
 * layouts persist, so enter/exit would never fire there.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const directional = { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" };
  return (
    <ViewTransition enter={directional} exit={directional} default="none">
      {children}
    </ViewTransition>
  );
}
