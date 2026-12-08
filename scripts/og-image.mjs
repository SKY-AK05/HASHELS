// Regenerate with: node scripts/og-image.mjs
import { createRequire } from 'node:module';
const load = createRequire(createRequire(import.meta.url).resolve('astro/package.json'));
const sharp = load('sharp');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Segoe UI, Arial, sans-serif">
  <rect width="1200" height="630" fill="#F4F4F2"/>
  <rect x="80" y="80" width="88" height="88" rx="22" fill="#1E1E1E"/>
  <path d="M105 102h11v17h17v-17h11v44h-11v-17h-17v17h-11z" fill="#fff"/>
  <text x="192" y="140" font-size="44" font-weight="800" fill="#1E1E1E">HASHELS</text>
  <text x="80" y="345" font-size="88" font-weight="700" fill="#1E1E1E">Business. Finance.</text>
  <text x="80" y="450" font-size="88" font-weight="700" fill="#1E1E1E">Travel. Solutions.</text>
  <text x="80" y="550" font-size="32" fill="#5A5A5A">Hashels Enterprises · Nerul, Navi Mumbai</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile('public/og-image.png');
