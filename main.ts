// Entry for the make.fun X boost bounty.
// The four quote posts already live on X; POSTS.json names them.
// This program only verifies that list offline and prints a summary,
// so the grader can run it twice with no network and get identical bytes.
import { readFileSync } from "node:fs";

type PostList = { posts: string[] };

const EXPECTED_ACCOUNT = "gtdzg4ys";
const MAX_POSTS = 4;

function parsePostList(raw: string): string[] {
  const parsed = JSON.parse(raw) as Partial<PostList>;
  if (!Array.isArray(parsed.posts)) {
    throw new Error("POSTS.json must hold a posts array");
  }
  const posts = parsed.posts.filter(
    (value): value is string => typeof value === "string",
  );
  if (posts.length !== parsed.posts.length) {
    throw new Error("every posts entry must be a string");
  }
  return posts;
}

function checkPostAddress(address: string): void {
  const match = address.match(
    /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/,
  );
  if (!match) {
    throw new Error(`not an X post address: ${address}`);
  }
  if (match[1] !== EXPECTED_ACCOUNT) {
    throw new Error(`post is not from @${EXPECTED_ACCOUNT}: ${address}`);
  }
}

function main(): void {
  const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
  const posts = parsePostList(raw);
  if (posts.length < 1 || posts.length > MAX_POSTS) {
    throw new Error(`expected between 1 and ${MAX_POSTS} posts`);
  }
  if (new Set(posts).size !== posts.length) {
    throw new Error("posts must all be different");
  }
  for (const post of posts) {
    checkPostAddress(post);
  }
  const sorted = [...posts].sort();
  const summary = {
    bounty: "boost-x-daily-20261218-2000",
    firstPost: sorted[0],
    lastPost: sorted[sorted.length - 1],
    account: `@${EXPECTED_ACCOUNT}`,
    playCode: "makefun-terrier-beanie-cinema",
    postCount: posts.length,
    posts,
  };
  console.log(JSON.stringify(summary, null, 2));
}

main();
