// main.ts — news-image-20261205 v13 entrypoint (Node 22, stdlib only).
// Copies the pre-rendered entry image beside this file to the output dir.
// The image itself is drawn deterministically by draw_image.py (Python 3 +
// Pillow, fixed colours, fixed JPEG quality 88, no timestamps, no random);
// two runs of the draw script are byte-identical (see README).
import { copyFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const out = process.env.MAKEFUN_OUTPUT_DIR || "output";
const src = join(import.meta.dirname, "entry.png");
const buf = readFileSync(src);
if (buf[0] !== 0xff || buf[1] !== 0xd8 || buf[2] !== 0xff) {
  throw new Error("entry.png is not a JPEG (bad magic bytes)");
}
copyFileSync(src, join(out, "entry.png"));
console.log(`copied entry.png (${buf.length} bytes) to ${out}/entry.png`);
