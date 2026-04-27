# multi-file-refactor-ordered

A coding-agent eval task from [ugly-studio](https://github.com/Effective-Nihilists). The `main` branch is the starting state — the same fixture an agent sees on turn 0.

**Kind:** `feature`  •  **Tags:** `ts`, `vitest`, `multi-file`, `ordering`

## Prompt

> Extract the `Product` interface from src/catalog.ts into a new src/types.ts. Update every file that imports `Product` to import it from src/types.ts instead. After the refactor, `tsc --noEmit` must pass, tests must pass, and src/catalog.ts must no longer declare `Product`. The existing consumers are src/search.ts, src/render.ts, and src/api.ts.

## Success criteria

New file src/types.ts exists and exports `Product`. src/catalog.ts no longer declares `Product` (but still imports it from ./types.js if it needs it). src/search.ts, src/render.ts, and src/api.ts all import `Product` from ./types.js. `tsc --noEmit` is clean and `npm test` passes. Order matters — if the agent deletes Product from catalog.ts before creating types.ts, intermediate tsc checks fail.

## Budget

- Max turns: 20
- Max cost (USD): 1
- Timeout: 240s

## Branches

Each eval run pushes a branch named `<model-slug>-<unix-timestamp>` (e.g. `opus-4-7-1745764987`, `auto-1745765012`). Diff any branch against `main` to see what that model produced.

## Local run

```bash
npm install
npm test  # if defined — see package.json
```

## Grading

If `eval/check.ts` exists, the eval harness runs it after the agent finishes. It returns a deterministic pass/fail scorecard.
