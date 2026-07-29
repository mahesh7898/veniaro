// Generates favicon assets from the official Veniaro logo PNG.
// Source: /public/logo/veniaro-logo.png (2000x2000, transparent BG).
// We downsample from this high-res source — never upscale — so each output
// stays sharp on every display density.

import sharp from "sharp";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "..");
const SRC = path.join(PROJECT_ROOT, "public", "logo", "veniaro-logo.png");
const PUBLIC = path.join(PROJECT_ROOT, "public");

const PNG_SIZES = [16, 32, 48, 180, 192, 512];

async function makePng(size) {
  const out = path.join(PUBLIC, `favicon-${size}x${size}.png`);
  await sharp(SRC)
    .resize(size, size, {
      kernel: sharp.kernel.lanczos3,
      fit: "contain",
      background: { r: 11, g: 11, b: 15, alpha: 1 },
    })
    .png({ compressionLevel: 9 })
    .toFile(out);
  console.log(`wrote ${path.relative(PROJECT_ROOT, out)}`);
}

async function makeAppleTouch() {
  const out = path.join(PUBLIC, "apple-touch-icon.png");
  await sharp(SRC)
    .resize(180, 180, {
      kernel: sharp.kernel.lanczos3,
      fit: "contain",
      background: { r: 11, g: 11, b: 15, alpha: 1 },
    })
    .png({ compressionLevel: 9 })
    .toFile(out);
  console.log(`wrote ${path.relative(PROJECT_ROOT, out)}`);
}

async function makeAndroidChrome(size, name) {
  const out = path.join(PUBLIC, name);
  await sharp(SRC)
    .resize(size, size, {
      kernel: sharp.kernel.lanczos3,
      fit: "contain",
      background: { r: 11, g: 11, b: 15, alpha: 1 },
    })
    .png({ compressionLevel: 9 })
    .toFile(out);
  console.log(`wrote ${path.relative(PROJECT_ROOT, out)}`);
}

// Manual multi-resolution .ico encoder. ICO format: ICONDIR header +
// ICONDIRENTRY table + concatenated PNG payloads (modern .ico supports PNG).
async function makeFaviconIco() {
  const sizes = [16, 32, 48];
  const pngBuffers = await Promise.all(
    sizes.map((s) =>
      sharp(SRC)
        .resize(s, s, {
          kernel: sharp.kernel.lanczos3,
          fit: "contain",
          background: { r: 11, g: 11, b: 15, alpha: 1 },
        })
        .png()
        .toBuffer()
    )
  );

  // ICONDIR (6 bytes): reserved=0, type=1 (icon), count
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(sizes.length, 4);

  // ICONDIRENTRY (16 bytes per image): width, height, colorCount, reserved,
  // planes, bitCount, sizeInBytes, offset.
  const entrySize = 16;
  const tableSize = header.length + entrySize * sizes.length;
  const offsets = [];
  let cursor = tableSize;
  for (const buf of pngBuffers) {
    offsets.push(cursor);
    cursor += buf.length;
  }

  const entries = Buffer.alloc(entrySize * sizes.length);
  sizes.forEach((s, i) => {
    const base = i * entrySize;
    // ICO dimensions: 0 means 256 (we only go up to 48, so always the real value)
    entries.writeUInt8(s === 256 ? 0 : s, base + 0); // width
    entries.writeUInt8(s === 256 ? 0 : s, base + 1); // height
    entries.writeUInt8(0, base + 2); // color count (0 for >=8bpp)
    entries.writeUInt8(0, base + 3); // reserved
    entries.writeUInt16LE(1, base + 4); // color planes
    entries.writeUInt16LE(32, base + 6); // bits per pixel
    entries.writeUInt32LE(pngBuffers[i].length, base + 8); // size
    entries.writeUInt32LE(offsets[i], base + 12); // offset
  });

  const ico = Buffer.concat([header, entries, ...pngBuffers]);
  const out = path.join(PUBLIC, "favicon.ico");
  await writeFile(out, ico);
  console.log(`wrote ${path.relative(PROJECT_ROOT, out)} (${ico.length} bytes, ${sizes.join("/")})`);
}

async function main() {
  try {
    await readFile(SRC);
  } catch {
    throw new Error(`Source logo not found at ${SRC}`);
  }

  for (const s of PNG_SIZES) {
    await makePng(s);
  }
  await makeAppleTouch();
  await makeAndroidChrome(192, "android-chrome-192x192.png");
  await makeAndroidChrome(512, "android-chrome-512x512.png");
  await makeFaviconIco();
  console.log("favicons generated");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
