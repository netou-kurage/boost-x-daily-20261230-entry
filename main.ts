// Entry program for the make.fun boost-x-daily round closing 2027-01-01 05:00 JST.
// The entry itself is four public quote posts on X; this program only hands
// POSTS.json to the grader by copying it into the output directory.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postsPath = join(sourceDir, 'POSTS.json');
const parsed = JSON.parse(readFileSync(postsPath, 'utf8')) as { posts?: unknown };

if (!Array.isArray(parsed.posts) || parsed.posts.length === 0 || parsed.posts.length > 4) {
  console.error('POSTS.json must list between one and four post addresses.');
  process.exit(1);
}

for (const post of parsed.posts) {
  if (typeof post !== 'string' || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
    console.error(`Not an X post address: ${String(post)}`);
    process.exit(1);
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(postsPath, join(outputDir, 'POSTS.json'));
const uniquePosts = new Set(parsed.posts as string[]);
if (uniquePosts.size !== parsed.posts.length) {
  console.error('POSTS.json lists the same post more than once.');
  process.exit(1);
}

console.log(`Handed in ${parsed.posts.length} post(s).`);
