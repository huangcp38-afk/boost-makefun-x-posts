// Entry program for the make.fun boost-posts bounty (Node 22, standard library only, no network).
// The entry itself is four quote posts on X from @chaoyangHCY; this program copies POSTS.json
// from the repository root to the output directory so the house can read the post addresses.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Validate the post list before handing it over: 1-4 X status addresses,
// all from one account, no duplicates.
const data = JSON.parse(readFileSync(join(botDir, 'POSTS.json'), 'utf8'));
const posts: unknown = data?.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error('POSTS.json must list between 1 and 4 posts');
}
const handles = new Set<string>();
for (const post of posts) {
  const match = typeof post === 'string'
    ? post.match(/^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/\d+$/)
    : null;
  if (!match) throw new Error(`not an X status address: ${String(post)}`);
  handles.add(match[1].toLowerCase());
}
if (handles.size !== 1) throw new Error('all posts must come from one X account');
if (new Set(posts).size !== posts.length) throw new Error('duplicate post address');

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), JSON.stringify({ posts }, null, 2) + '\n');
console.log(`POSTS.json validated (${posts.length} posts) and copied to output`);
