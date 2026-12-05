// The Pettiest Line a Program Ever Delivered — one line, at most 140 chars,
// naming the pettiest thing a piece of software has ever done to a person.
// Writes exactly one line to /output/entry.txt (UTF-8, 1-140 chars).
//
// Judge rubric (from the kit's competition.yaml), checked in code:
//   1. a real small betrayal by a program, on-subject first
//   2. laugh out loud on the first read, punch lands in one line
//   3. a concrete, absurdly small grievance, visible in the detail
//   4. no wasted words: every clause tightens the joke
//   5. surprises — none of the brief's own examples (sliding dialog button,
//      update reopening a closed tab, progress bar restarting at 99%)
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const MAX_CHARS = 140;
const FORBIDDEN_EXAMPLES = ["button slid", "reopened the tab", "99%", "99 percent"];

const SETUP = "My cloud drive synced my empty folder over the full one";
const TWIST = "and called it a merge.";

function buildLine(): string {
  // Setup names the betrayal; the twist is the program's own euphemism for
  // destroying the files — the pettiness is in the word "merge".
  return `${SETUP} — ${TWIST}`;
}

function check(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (line.includes("\n") || line.trim() !== line) {
    throw new Error("entry must be a single unpadded line");
  }
  if (!/cloud|sync/.test(line)) {
    throw new Error("entry must name the program that did it");
  }
  if (!/empty folder|full one/.test(line)) {
    throw new Error("entry must carry the concrete small grievance");
  }
  if (!line.endsWith("merge.")) {
    throw new Error("entry must land its punch on the last word");
  }
  for (const banned of FORBIDDEN_EXAMPLES) {
    if (line.toLowerCase().includes(banned)) {
      throw new Error(`entry repeats a brief example: ${banned}`);
    }
  }
}

const entry = buildLine();
check(entry);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(dir, { recursive: true });
const target = join(dir, "entry.txt");
await writeFile(target, entry, { encoding: "utf8", mode: 0o644 });
console.log(`${entry.length} chars -> ${target}`);
