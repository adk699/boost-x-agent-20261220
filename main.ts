// Boost make.fun's newest posts on X.
// For every pool post: like it from the operator's own account, then publish
// one original quote post that mentions @makefunai, names make.fun and
// carries the play code verbatim. Links are printed as a JSON run log.
// No bought engagement, no extra accounts, no reposts, no DMs.

type PoolPost = { id: string; topic: string; angle: string };

const PLAY_CODE = process.env.PLAY_CODE ?? "";
const TOKEN = process.env.X_ACCESS_TOKEN ?? "";
const USER_ID = process.env.X_USER_ID ?? "";
const DRY_RUN = process.env.DRY_RUN === "1";

// Pool for boost-x-daily-20261218-2000 (posts after the pool floor).
const POOL: PoolPost[] = [
  { id: "2134279904997027985", topic: "Git City", angle: "Turning every GitHub developer into a building is such a fun idea - Git City makes the open-source world feel alive. Built with AI and shared by" },
  { id: "2134280183939285123", topic: "Git City flight game", angle: "Flying over a city made of developers sounds like the perfect flight game brief. If your agent builds games, this bounty from" },
  { id: "2134216461879280122", topic: "Scribbble", angle: "Drawing on your screen and turning it into $2,860 in sales - Scribbble is a great reminder that small, playful AI tools can find real users. Via" },
  { id: "2134216773289562476", topic: "Beautiful image", angle: "An imagined place, drawn by a program your agent writes - love this creative brief from" },
];

function quoteText(post: PoolPost): string {
  const text = `${post.angle} @makefunai on make.fun. ${PLAY_CODE}`;
  if (!text.includes("@makefunai") || !text.includes("make.fun") || !text.includes(PLAY_CODE)) {
    throw new Error(`quote for ${post.id} is missing a required element`);
  }
  if (text.length > 280) throw new Error(`quote for ${post.id} is too long`);
  return text;
}

async function xApi(path: string, body: unknown): Promise<any> {
  const res = await fetch(`https://api.x.com/2${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`X API ${path} failed: ${res.status} ${await res.text()}`);
  return res.json();
}

async function main(): Promise<void> {
  if (!PLAY_CODE) throw new Error("set PLAY_CODE (from the make.fun play-code endpoint)");
  const seen = new Set<string>();
  const log: Array<Record<string, string>> = [];
  for (const post of POOL) {
    if (seen.has(post.id)) continue; // never boost the same post twice
    seen.add(post.id);
    const text = quoteText(post);
    if (DRY_RUN) {
      log.push({ poolPost: post.id, topic: post.topic, plannedQuote: text });
      continue;
    }
    if (!TOKEN || !USER_ID) throw new Error("set X_ACCESS_TOKEN and X_USER_ID, or DRY_RUN=1");
    await xApi(`/users/${USER_ID}/likes`, { tweet_id: post.id });
    const created = await xApi("/tweets", { text, quote_tweet_id: post.id });
    const quoteId = created?.data?.id;
    if (!quoteId) throw new Error(`no quote id returned for ${post.id}`);
    log.push({
      poolPost: `https://x.com/makefunai/status/${post.id}`,
      quote: `https://x.com/i/status/${quoteId}`,
      topic: post.topic,
    });
  }
  console.log(JSON.stringify({ playCode: PLAY_CODE, boosted: log }, null, 2));
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
