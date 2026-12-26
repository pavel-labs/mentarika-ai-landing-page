// Rasterizes public/favicon.svg into the PNG icons that phones and browsers ask for. Runs on
// `prebuild`: the SVG is the only picture made by hand.
import { Resvg } from '@resvg/resvg-js';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const publicDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const tile = readFileSync(join(publicDir, 'favicon.svg'), 'utf8');
// Phones cut an app icon to their own shape. For them the tile fills the whole square, and the mark
// is smaller, so that no shape cuts into it.
const square = tile
  .replace(/ rx="[^"]+"/, '')
  .replace(/(<rect [^>]+>)([\s\S]+)(<\/svg>)/, '$1<g transform="matrix(.8 0 0 .8 4.8 4.8)">$2</g>$3');

const targets = [
  { file: 'favicon-32.png', size: 32, svg: tile },
  { file: 'icon-192.png', size: 192, svg: tile },
  { file: 'icon-512.png', size: 512, svg: tile },
  { file: 'icon-1024.png', size: 1024, svg: tile },
  { file: 'apple-touch-icon.png', size: 180, svg: square },
  { file: 'icon-maskable-512.png', size: 512, svg: square },
];

mkdirSync(publicDir, { recursive: true });

for (const { file, size, svg } of targets) {
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng();
  writeFileSync(join(publicDir, file), png);
  console.log(`icons: wrote ${file} (${size}px)`);
}
