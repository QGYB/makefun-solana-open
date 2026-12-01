import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const pitch = 'On Solana, you can send a penny across an ocean for a fraction of a cent in network fees.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), pitch, 'utf8');
