// Longest palindromic substring length, one answer per input line.
// Input lines are printable ASCII bytes, so the scan works on raw bytes
// and letter case / spaces / punctuation all count exactly as written.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir).find((f) => f.endsWith(".in")) as string;
const data = readFileSync(join(inDir, name));

// Radii buffers are reused for every line (spec caps lines at 5000 bytes,
// but they grow if a longer line ever shows up).
let odd = new Int32Array(8192);
let even = new Int32Array(8192);

function longest(start: number, end: number): number {
  const n = end - start;
  if (n < 2) return n;
  if (n > odd.length) { odd = new Int32Array(n); even = new Int32Array(n); }
  // A line of one repeated byte is its own longest palindrome.
  let uniform = true;
  for (let i = start + 1; i < end; i++) {
    if (data[i] !== data[start]) { uniform = false; break; }
  }
  if (uniform) return n;

  let best = 1;
  // Odd-length palindromes: odd[i] = radius count around centre i.
  let left = 0;
  let right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 1 : Math.min(odd[left + right - i], right - i + 1);
    while (i - k >= 0 && i + k < n && data[start + i - k] === data[start + i + k]) k++;
    odd[i] = k--;
    if (i + k > right) { left = i - k; right = i + k; }
    if (2 * k + 1 > best) best = 2 * k + 1;
  }
  // Even-length palindromes: even[i] = radius around the gap before i.
  left = 0;
  right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 0 : Math.min(even[left + right - i + 1], right - i + 1);
    while (i - k - 1 >= 0 && i + k < n && data[start + i - k - 1] === data[start + i + k]) k++;
    even[i] = k--;
    if (i + k > right) { left = i - k - 1; right = i + k; }
    if (2 * (k + 1) > best) best = 2 * (k + 1);
  }
  return best;
}

const answers: string[] = [];
let lineStart = 0;
for (let i = 0; i < data.length; i++) {
  if (data[i] === 10) {
    answers.push(String(longest(lineStart, i)));
    lineStart = i + 1;
  }
}
if (lineStart < data.length) answers.push(String(longest(lineStart, data.length)));

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, name.replace(/\.in$/, ".out")), answers.length ? answers.join("\n") + "\n" : "");
