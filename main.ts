// Entry for make.fun "Boost X daily 20261210" (slug: boost-x-daily-20261210-2000).
// Node 22, standard library only. The entry itself is the X posts: up to 4 posts
// of our own on X, each quoting or directly replying to a different post of
// @makefunai's pool, each in its own words carrying make.fun / @makefunai and one
// of our play codes, with the pool post liked from the same account.
// This program only copies POSTS.json (the list of our posts' addresses) from the
// repository root to /output/POSTS.json and exits 0. Nothing it writes is scored:
// the house reads POSTS.json from the repository and the posts' counts from X.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
