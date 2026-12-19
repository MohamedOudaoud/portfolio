import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import type { CSSProperties, ReactNode } from "react";
import { ogImageSize } from "./seo";
import { siteUrl } from "./site";

/*
 * Social cards drawn with `next/og` (Satori): flexbox and inline styles only,
 * so the design tokens are repeated here as literals. They mirror the hero:
 * the Majorelle `field` block, `on-field` text, `field-muted` secondary text
 * (5.3:1 on field) and the dot grid, faded out under the text.
 */
const colors = {
  field: "#4a3ccf",
  onField: "#ffffff",
  fieldMuted: "#d9d5ff",
} as const;

const FONT_DIR = path.join(process.cwd(), "src", "assets", "fonts");

let fonts: Promise<{ regular: Buffer; semibold: Buffer }> | undefined;

/** Static TTF instances of Schibsted Grotesk (Satori reads neither woff2 nor variable fonts). */
function loadFonts() {
  fonts ??= Promise.all([
    readFile(path.join(FONT_DIR, "schibsted-grotesk-400.ttf")),
    readFile(path.join(FONT_DIR, "schibsted-grotesk-600.ttf")),
  ]).then(([regular, semibold]) => ({ regular, semibold }));
  return fonts;
}

/** Display text uses U+2011 (non-breaking hyphen); keep the cards to plain glyphs. */
export const plainText = (text: string) => text.replace(/\u2011/g, "-");

const host = siteUrl.replace(/^https?:\/\//, "");

/** The card frame: color block, dot grid, a top line, the content and the site's host. */
export async function renderOgCard({
  eyebrow,
  children,
}: {
  eyebrow: string;
  children: ReactNode;
}) {
  const { regular, semibold } = await loadFonts();

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        position: "relative",
        padding: "64px 72px",
        backgroundColor: colors.field,
        color: colors.onField,
        fontFamily: "Schibsted Grotesk",
      }}
    >
      <DotGrid />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          fontSize: 28,
          color: colors.fieldMuted,
        }}
      >
        <div
          style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: colors.onField }}
        />
        {eyebrow}
      </div>

      <div
        style={{ display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "center" }}
      >
        {children}
      </div>

      <div style={{ display: "flex", fontSize: 26, color: colors.fieldMuted }}>{host}</div>
    </div>,
    {
      ...ogImageSize,
      fonts: [
        { name: "Schibsted Grotesk", data: regular, weight: 400, style: "normal" },
        { name: "Schibsted Grotesk", data: semibold, weight: 600, style: "normal" },
      ],
    },
  );
}

/**
 * The hero's dot grid as SVG (Satori ignores repeating CSS gradients), faded
 * in from the left so the text side stays calm.
 */
function DotGrid() {
  const { width, height } = ogImageSize;
  const gap = 36;
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ position: "absolute", top: 0, left: 0 }}
    >
      <defs>
        <pattern id="dots" width={gap} height={gap} patternUnits="userSpaceOnUse">
          <circle cx={gap / 2} cy={gap / 2} r={1.8} fill="#ffffff" fillOpacity={0.4} />
        </pattern>
        <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0.25">
          <stop offset="0.35" stopColor="#ffffff" stopOpacity={0} />
          <stop offset="1" stopColor="#ffffff" stopOpacity={1} />
        </linearGradient>
        <mask id="fade-mask">
          <rect width={width} height={height} fill="url(#fade)" />
        </mask>
      </defs>
      <rect width={width} height={height} fill="url(#dots)" mask="url(#fade-mask)" />
    </svg>
  );
}

/** Stacks its children vertically (Satori lays out fragments and bare divs as rows). */
export function OgStack({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ display: "flex", flexDirection: "column", ...style }}>{children}</div>;
}

export const ogStyles = {
  title: { fontSize: 88, fontWeight: 600, lineHeight: 1.05, letterSpacing: "-0.02em" },
  lead: { fontSize: 36, lineHeight: 1.35, color: colors.fieldMuted },
  chip: {
    display: "flex",
    padding: "6px 16px",
    borderRadius: 6,
    border: `2px solid rgba(217,213,255,0.55)`,
    fontSize: 24,
    color: colors.onField,
  },
} as const;
