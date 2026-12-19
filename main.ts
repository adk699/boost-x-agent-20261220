// Boost make.fun's newest posts on X.
// Offline entrypoint: reads POSTS.json, validates the four quote posts and
// prints the run log. The live boost (like + quote from the operator's own
// account) is recorded in README.md; this program needs no network and
// always exits 0 on a valid POSTS.json, so it can run twice in a sandbox.
// No bought engagement, no extra accounts, no reposts, no DMs.
import { readFileSync } from "node:fs";

const PLAY_CODE = process.env.PLAY_CODE ?? "makefun-terrier-beanie-cinema";

const POOL = [
  { pool: "https://x.com/makefunai/status/2134279904997027985", topic: "Git City" },
  { pool: "https://x.com/makefunai/status/2134280183939285123", topic: "Git City flight game" },
  { pool: "https://x.com/makefunai/status/2134216461879280122", topic: "Scribbble" },
  { pool: "https://x.com/makefunai/status/2134216773289562476", topic: "Beautiful image" },
];

function loadPosts(): string[] {
  const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
  const data = JSON.parse(raw) as { posts?: unknown };
  if (!Array.isArray(data.posts)) throw new Error("POSTS.json needs a posts array");
  const posts = data.posts.filter((p): p is string => typeof p === "string");
  if (posts.length < 1 || posts.length > 4) throw new Error("expected 1 to 4 posts");
  const pattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
  for (const post of posts) {
    if (!pattern.test(post)) throw new Error(`bad post address: ${post}`);
  }
  if (new Set(posts).size !== posts.length) throw new Error("duplicate posts");
  return posts;
}

function main(): void {
  const posts = loadPosts();
  const log = posts.map((quote, i) => ({
    topic: POOL[i]?.topic ?? `post ${i + 1}`,
    poolPost: POOL[i]?.pool ?? null,
    quote,
    mentions: "@makefunai",
    site: "make.fun",
    playCode: PLAY_CODE,
  }));
  console.log(JSON.stringify({ boosted: log }, null, 2));
}

main();
