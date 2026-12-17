"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/** Distance between grid points, in CSS pixels. */
const SPACING = 32;
/** Radius of the cursor's influence (Gaussian sigma), in CSS pixels. */
const REACH = 110;
/** How far points are pushed away from the cursor at full strength. */
const PUSH = 14;
/** Radius of the soft glow that follows the cursor. */
const GLOW_RADIUS = 280;

type Rgb = [number, number, number];

/** Reads a `#rrggbb` CSS custom property, with a fallback. */
function readColor(style: CSSStyleDeclaration, name: string, fallback: Rgb): Rgb {
  const hex = style.getPropertyValue(name).trim();
  const match = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
  if (!match) return fallback;
  return [parseInt(match[1]!, 16), parseInt(match[2]!, 16), parseInt(match[3]!, 16)];
}

const rgba = ([r, g, b]: Rgb, alpha: number) => `rgba(${r},${g},${b},${alpha})`;

/**
 * A dot-and-line grid that bends away from the cursor and brightens around it,
 * with a soft glow, drawn on a canvas behind the hero's content. Without a
 * mouse (touch) or while the cursor is elsewhere, the glow drifts slowly on its
 * own. It pauses when off-screen or in a hidden tab, renders one still frame
 * for `prefers-reduced-motion`, and stays out of the accessibility tree.
 *
 * Its parent must be positioned; the canvas listens to pointer moves on it.
 */
export function GridBackground({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const style = getComputedStyle(canvas);
    const ink = readColor(style, "--on-field", [255, 255, 255]);
    const glow = readColor(style, "--field-muted", [217, 213, 255]);
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    // The cursor, when it is over the hero.
    const pointer = { x: 0, y: 0, inside: false };
    // The smoothed focus point actually drawn, and its strength (0 to 1).
    const focus = { x: 0, y: 0, strength: 0 };

    /** A slow Lissajous path, used when there is no cursor to follow. */
    const drift = (time: number) => ({
      x: width * (0.62 + 0.28 * Math.sin(time * 0.00021)),
      y: height * (0.5 + 0.32 * Math.sin(time * 0.00029 + 1.3)),
    });

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const { x: fx, y: fy, strength } = focus;

      if (strength > 0.01) {
        const halo = ctx.createRadialGradient(fx, fy, 0, fx, fy, GLOW_RADIUS);
        // Capped so field-muted text stays AA (≥ 4.5:1) even at the brightest spot.
        halo.addColorStop(0, rgba(glow, 0.08 * strength));
        halo.addColorStop(1, rgba(glow, 0));
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, width, height);
      }

      // Grid points, centered so the margins are even, displaced by the focus.
      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      const offsetX = (width - (cols - 1) * SPACING) / 2;
      const offsetY = (height - (rows - 1) * SPACING) / 2;
      const xs = new Float32Array(cols * rows);
      const ys = new Float32Array(cols * rows);
      const heat = new Float32Array(cols * rows);

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const i = row * cols + col;
          const x = offsetX + col * SPACING;
          const y = offsetY + row * SPACING;
          const dx = x - fx;
          const dy = y - fy;
          const distance = Math.hypot(dx, dy) || 1;
          const influence = strength * Math.exp(-(distance * distance) / (2 * REACH * REACH));
          xs[i] = x + (dx / distance) * influence * PUSH;
          ys[i] = y + (dy / distance) * influence * PUSH;
          heat[i] = influence;
        }
      }

      // Lines: one faint pass, as polylines through the displaced points.
      ctx.lineWidth = 1;
      ctx.strokeStyle = rgba(ink, 0.07);
      ctx.beginPath();
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const i = row * cols + col;
          if (col === 0) ctx.moveTo(xs[i]!, ys[i]!);
          else ctx.lineTo(xs[i]!, ys[i]!);
        }
      }
      for (let col = 0; col < cols; col++) {
        for (let row = 0; row < rows; row++) {
          const i = row * cols + col;
          if (row === 0) ctx.moveTo(xs[i]!, ys[i]!);
          else ctx.lineTo(xs[i]!, ys[i]!);
        }
      }
      ctx.stroke();

      // Dots: brighter and larger near the focus.
      for (let i = 0; i < xs.length; i++) {
        const h = heat[i]!;
        ctx.fillStyle = rgba(ink, 0.16 + 0.6 * h);
        ctx.beginPath();
        ctx.arc(xs[i]!, ys[i]!, 1 + 1.3 * h, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (time: number) => {
      const target = pointer.inside ? pointer : drift(time);
      const targetStrength = pointer.inside ? 1 : 0.55;
      focus.x += (target.x - focus.x) * 0.12;
      focus.y += (target.y - focus.y) * 0.12;
      focus.strength += (targetStrength - focus.strength) * 0.06;
      draw();
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    /** Animates when allowed and worth it; otherwise draws one still frame. */
    const update = () => {
      stop();
      if (reducedMotion.matches) {
        Object.assign(focus, drift(0), { strength: 0.55 });
        draw();
      } else if (visible && !document.hidden) {
        frame = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = host.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.inside = true;
    };
    const onPointerLeave = () => {
      pointer.inside = false;
    };

    resize();
    Object.assign(focus, drift(performance.now()));
    update();
    canvas.dataset.ready = "";

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (!frame) draw();
    });
    resizeObserver.observe(host);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      update();
    });
    intersectionObserver.observe(host);
    host.addEventListener("pointermove", onPointerMove);
    host.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", update);
    reducedMotion.addEventListener("change", update);

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 size-full opacity-0 transition-opacity duration-1000 data-ready:opacity-100",
        // Quieter under the text on the left, fully present on the right.
        "[mask-image:linear-gradient(to_right,rgb(0_0_0/0.45),black_65%)]",
        className,
      )}
    />
  );
}
