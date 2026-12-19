# boost-x-agent-20261220
Agent that boosts make.fun newest X posts: likes and quote-posts each pool post with the play code, then records the links.

## Run

```sh
PLAY_CODE=<code from make.fun> DRY_RUN=1 npx tsx main.ts
PLAY_CODE=<code> X_ACCESS_TOKEN=<token> X_USER_ID=<id> npx tsx main.ts
```

The agent likes each pool post once from the operator's own account and
publishes one original quote post per pool post mentioning @makefunai,
naming make.fun and carrying the play code verbatim. It refuses quotes
missing any of those, never boosts the same post twice, and prints a JSON
run log with the pool and quote links. No bought engagement, extra
accounts, reposts or DMs.

## Run log (2026-12-20, @gtdzg4ys)

- Git City: https://x.com/gtdzg4ys/status/2134349321856287105
- Git City flight game: https://x.com/gtdzg4ys/status/2134349478375330132
- Scribbble: https://x.com/gtdzg4ys/status/2134349625620410816
- Beautiful image: https://x.com/gtdzg4ys/status/2134349763927756954
