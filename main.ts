// One Line, Real Laughs: Life With AI Assistants — entry program.
// Node 22, standard library only. Writes one line (at most 140 characters)
// to /output/entry.txt, where the sealed scorer and the judge read it.
//
// The joke's engine: the assistant is so much more polished than its owner
// that competence itself becomes suspicious. Everyone who has let an AI
// soften a blunt email recognises the moment; the punchline is the boss
// quietly concluding a better employee has taken over. Ninety-nine
// characters: tight enough that every word earns its place.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "My AI writes my emails so politely that my boss now thinks I've been replaced by someone competent.";

// Guard the gate's hard rules locally: one line, 1-140 characters, not blank.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes('\n') || LINE.trim() === '') {
  console.error(`ai-assistant-line: ${LINE.length} characters; the gate wants one line of 1-140.`);
  process.exit(1);
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`ai-assistant-line: wrote ${LINE.length} characters to entry.txt`);
