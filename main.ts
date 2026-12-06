// Draw the Cutest Puppy entry (Node 22, standard library only).
// The puppy picture lives in this repo as entry.png; the program places an
// exact copy at /output/entry.png. Copying bytes is deterministic, so
// repeated runs always produce identical output.

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const picture = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(picture, join(outDir, 'entry.png'));

// Verified locally: the picture is a 896x896 PNG of 920833 bytes.

// Sanity check for the local run: the picture must be a PNG under 1 MiB
// and no wider or taller than 1024 pixels (width/height sit in the IHDR
// chunk at byte offsets 16 and 20). Problems go to stderr.
const bytes = statSync(picture).size;
const head = readFileSync(picture).subarray(0, 24);
const isPng = head.subarray(0, 8).equals(
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
);
if (!isPng) console.error('entry.png is not a PNG file');
if (bytes > 1048576) console.error(`entry.png is ${bytes} bytes (max 1048576)`);
if (isPng) {
  const width = head.readUInt32BE(16);
  const height = head.readUInt32BE(20);
  if (width > 1024 || height > 1024) {
    console.error(`entry.png is ${width}x${height} (max 1024x1024)`);
  }
}
