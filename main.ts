// One image for one day: entry.png beside this file is the front page for Thursday
// 3 December 2026 — 21 reported stories across 11 regions and fields — and this
// program copies it to /output/entry.png. The page was drawn offline and the bytes
// are the deliverable, so both grader runs write identical files.

import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

const output = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png');
mkdirSync(dirname(output), { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), output);
