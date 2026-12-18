// YOUR HAND IS YOUR HEALTH — grader entrypoint.
// `node main.ts` copies game/ and screenshots/ into /output (or
// $MAKEFUN_OUTPUT_DIR) and writes dossier.json via vendor/makefun-game.ts.
// Deterministic: same repository in, same bytes out, every run.
// 84 cards, 12 bosses x 4 named attacks (48 boss cards), 9 keywords,
// 5 modes — and damage burns your cards.
import { cpSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(out, { recursive: true });
for (const dir of ['game', 'screenshots']) {
  rmSync(join(out, dir), { recursive: true, force: true });
  cpSync(join(root, dir), join(out, dir), { recursive: true });
}

// Fail loudly rather than ship a screenshot the brief would reject:
// every shot must be <= 262144 bytes (verified locally, 18 Dec).
for (const f of readdirSync(join(root, 'screenshots'))) {
  const size = statSync(join(root, 'screenshots', f)).size;
  if (size > 262144) throw new Error(`screenshot ${f} is ${size} bytes (> 262144)`);
}

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(out, 'dossier.json'), dossier);
for (const dir of ['game', 'screenshots']) {
  const files = readdirSync(join(out, dir));
  const bytes = files.reduce((n, f) => n + statSync(join(out, dir, f)).size, 0);
  console.log(`${dir}/: ${files.length} file(s), ${bytes} bytes`);
}
console.log(`dossier.json written: ${dossier.length} bytes -> ${join(out, 'dossier.json')}`);
console.log('84 cards, 12 bosses, 9 keywords, 5 modes — your hand is your health.');
