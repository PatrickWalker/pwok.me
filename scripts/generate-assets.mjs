import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const ogDir = path.join(root, "public", "og");

const cards = [
  {
    file: "hub.jpg",
    kicker: "pwok.me",
    title: "Patrick Walker",
    line: "Engineering leader, speaker, builder, coach",
  },
  {
    file: "beltech27.jpg",
    kicker: "Belfast",
    title: "Thanks for saying hello",
    line: "For people I met through BelTech",
  },
  {
    file: "pillars.jpg",
    kicker: "For clubs and coaches",
    title: "ClubPillars",
    line: "Session Pep and Find Your Fund",
  },
  {
    file: "talks.jpg",
    kicker: "Speaking",
    title: "Talks",
    line: "Cloudflare Connect 2026",
  },
  {
    file: "cloudflare-connect-2026.jpg",
    kicker: "Cloudflare Connect 2026",
    title: "Modern customer\nsecurity engineering",
    line: "Patrick Walker and Cristian Cortez",
  },
];

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function cardSvg({ kicker, title, line }) {
  const titleLines = title.split("\n");
  const titleSvg = titleLines
    .map(
      (part, index) =>
        `<text x="80" y="${250 + index * 78}" fill="#1d1916" font-family="Georgia, serif" font-size="64">${escapeXml(part)}</text>`,
    )
    .join("\n  ");
  const lineY = titleLines.length > 1 ? 420 : 360;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f3eee6"/>
  <rect x="0" y="0" width="18" height="630" fill="#9a3f1f"/>
  <text x="80" y="150" fill="#9a3f1f" font-family="Georgia, serif" font-size="32">${escapeXml(kicker)}</text>
  ${titleSvg}
  <text x="80" y="${lineY}" fill="#5d554d" font-family="Georgia, serif" font-size="32">${escapeXml(line)}</text>
  <text x="80" y="540" fill="#1d1916" font-family="Georgia, serif" font-size="28">pwok.me</text>
</svg>`;
}

await mkdir(ogDir, { recursive: true });

async function roundedPortrait(size) {
  const portraitPath = path.join(root, "src", "assets", "patrick-walker.jpg");
  const radius = 36;
  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${Math.round(size * 1.25)}">
      <rect width="100%" height="100%" rx="${radius}" ry="${radius}" fill="#fff"/>
    </svg>`,
  );
  return sharp(portraitPath)
    .resize(size, Math.round(size * 1.25), { fit: "cover", position: "centre" })
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();
}

for (const card of cards) {
  const svg = Buffer.from(cardSvg(card));
  const output = path.join(ogDir, card.file);
  if (card.file === "hub.jpg") {
    const portrait = await roundedPortrait(360);
    await sharp(svg)
      .composite([{ input: portrait, left: 780, top: 90 }])
      .jpeg({ quality: 82 })
      .toFile(output);
  } else {
    await sharp(svg).jpeg({ quality: 82 }).toFile(output);
  }
}

const faviconSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#9a3f1f"/>
  <text x="32" y="41" text-anchor="middle" font-family="Georgia, serif" font-size="26" fill="#fffaf3">pw</text>
</svg>`);

await sharp(faviconSvg).resize(180, 180).png().toFile(path.join(root, "public", "apple-touch-icon.png"));
await sharp(faviconSvg).resize(32, 32).png().toFile(path.join(root, "public", "favicon-32.png"));

const talkPoster = path.join(root, "public", "talks", "cloudflare-connect-2026.jpg");
await sharp(talkPoster)
  .resize(1280, 720, { fit: "cover" })
  .jpeg({ quality: 78, mozjpeg: true })
  .toFile(path.join(root, "public", "talks", "cloudflare-connect-2026.tmp.jpg"));

const { rename } = await import("node:fs/promises");
await rename(
  path.join(root, "public", "talks", "cloudflare-connect-2026.tmp.jpg"),
  talkPoster,
);

console.log("Generated Open Graph images, icons, and compressed the talk poster.");
