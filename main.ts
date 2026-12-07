// Fastest RLE: Runs at Full Speed — Node 22, zero dependencies.
//
// Contract: read raw bytes from /input/<id>.in (up to 64 MiB; largest
// hidden test ~8 MB), write run-length encoding to /output/<id>.out: one
// line per maximal run, "<length> <byte-decimal>", LF-terminated, nothing
// else. Empty input gives an empty answer. Runs are never split (no cap
// at 255 or 65535); byte values are unsigned decimals, never hex.
//
// Speed: whole file read once as a Buffer; single scan tracking the
// current run; output lines collected and joined once.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const inName = readdirSync(inDir)[0];
const id = inName.slice(0, -3); // strip ".in"
const buf = readFileSync(inDir + '/' + inName);
const len = buf.length;

const parts: string[] = [];
let i = 0;
while (i < len) {
  const b = buf[i];
  let j = i + 1;
  while (j < len && buf[j] === b) j++;
  parts.push((j - i) + ' ' + b + '\n');
  i = j;
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/' + id + '.out', parts.join(''));
