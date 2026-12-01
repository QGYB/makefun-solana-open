import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const pitch = 'Blink twice. Solana has already moved your money across the world, for less than a tenth of a cent.';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), pitch, 'utf8');
