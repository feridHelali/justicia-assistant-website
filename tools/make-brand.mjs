// Génère les icônes du site à partir de l'icône de l'application (plus grande image du .ico) et l'image og.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import sharp from 'sharp';
const ico = await readFile(process.argv[2]);
const count = ico.readUInt16LE(4);
let best = null;
for (let i = 0; i < count; i++) {
  const o = 6 + i * 16;
  const w = ico[o] || 256, size = ico.readUInt32LE(o + 8), off = ico.readUInt32LE(o + 12);
  if (!best || w > best.w) best = { w, buf: ico.subarray(off, off + size) };
}
let img;
if (best.buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) img = best.buf;
else throw new Error('Image BMP dans le .ico : prévoir une conversion');
await mkdir('public/brand', { recursive: true });
for (const s of [32, 180, 512]) await sharp(img).resize(s, s).png().toFile(`public/brand/icon-${s}.png`);
await sharp(img).resize(32, 32).png().toFile('public/favicon.png');
const icon = await sharp(img).resize(300, 300).png().toBuffer();
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1e293b"/><stop offset="1" stop-color="#0f172a"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/><rect x="0" y="600" width="1200" height="30" fill="#b4232a"/><rect x="0" y="590" width="1200" height="10" fill="#b7862b"/></svg>`;
await sharp(Buffer.from(svg)).composite([{ input: icon, left: 450, top: 150 }]).jpeg({ quality: 85 }).toFile('public/og.jpg');
console.log('brand ok, source', best.w);
