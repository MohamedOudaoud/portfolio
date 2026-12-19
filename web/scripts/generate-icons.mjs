/**
 * Renders the app icons (Majorelle square with the initials) into src/app:
 * favicon.ico (16/32/48), icon.png (512) and apple-icon.png (180).
 *
 * Run from web/ after changing the monogram: `pnpm icons`.
 * The output is committed; static files skip the locale proxy, which would
 * otherwise rewrite a generated `/icon` route into the `[locale]` tree.
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og.js";
import { createElement as h } from "react";

const root = path.resolve(import.meta.dirname, "..");
const font = await readFile(path.join(root, "src/assets/fonts/schibsted-grotesk-600.ttf"));

const FIELD = "#4a3ccf";
const INITIALS = "MO";

/** @param {number} size @param {{ rounded: boolean }} options */
async function render(size, { rounded }) {
  const element = h(
    "div",
    {
      style: {
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: FIELD,
        borderRadius: rounded ? size * 0.22 : 0,
        color: "#ffffff",
        fontFamily: "Schibsted Grotesk",
        fontWeight: 600,
        fontSize: size * 0.42,
        letterSpacing: "-0.04em",
        // Optical centering: caps sit slightly high in the em box.
        paddingTop: size * 0.03,
      },
    },
    INITIALS,
  );
  const response = new ImageResponse(element, {
    width: size,
    height: size,
    fonts: [{ name: "Schibsted Grotesk", data: font, weight: 600, style: "normal" }],
  });
  return Buffer.from(await response.arrayBuffer());
}

/** ICO container holding PNG images (supported by every current browser). */
function toIco(images) {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, png }, i) => {
    const entry = 6 + 16 * i;
    header.writeUInt8(size >= 256 ? 0 : size, entry);
    header.writeUInt8(size >= 256 ? 0 : size, entry + 1);
    header.writeUInt16LE(1, entry + 4); // color planes
    header.writeUInt16LE(32, entry + 6); // bits per pixel
    header.writeUInt32LE(png.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += png.length;
  });
  return Buffer.concat([header, ...images.map(({ png }) => png)]);
}

const appDir = path.join(root, "src/app");
const icoSizes = [16, 32, 48];
const icoImages = await Promise.all(
  icoSizes.map(async (size) => ({ size, png: await render(size, { rounded: true }) })),
);

await Promise.all([
  writeFile(path.join(appDir, "favicon.ico"), toIco(icoImages)),
  writeFile(path.join(appDir, "icon.png"), await render(512, { rounded: true })),
  // iOS applies its own mask: keep the square full-bleed.
  writeFile(path.join(appDir, "apple-icon.png"), await render(180, { rounded: false })),
]);

console.log("Wrote favicon.ico, icon.png and apple-icon.png to src/app");
