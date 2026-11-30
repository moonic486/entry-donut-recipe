// make.fun entrypoint: hand in the recipe that sits beside this file.
// The grader runs `node --experimental-strip-types main.ts`; the recipe is copied to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set) byte for byte.

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.txt');
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const target = join(outDir, 'entry.txt');

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const bytes = statSync(target).size;
if (bytes === 0) {
  throw new Error(`entry.txt is empty: ${target}`);
}

console.log(`wrote ${target} (${bytes} bytes)`);
