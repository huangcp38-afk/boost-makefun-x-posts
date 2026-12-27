// Entry program for the make.fun boost-posts bounty (Node 22, standard library only, no network).
// The entry itself is four quote posts on X from @chaoyangHCY; this program copies POSTS.json
// from the repository root to the output directory so the house can read the post addresses.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
console.log('POSTS.json copied to output');
