# bug-fix-indirect-cause

A coding-agent eval task from [ugly-studio](https://github.com/Effective-Nihilists). The `main` branch is the starting state — the same fixture an agent sees on turn 0.

**Kind:** `bug-fix`  •  **Tags:** `ts`, `vitest`, `indirect`

## Prompt

> The test in src/total.test.ts is failing with a confusing error. Find and fix the root cause. The test file must not change.

## Success criteria

The failing test in src/total.test.ts passes. The visible error is `Cannot read properties of undefined` thrown inside formatTotal, but the real bug is in loadPrices (src/prices.ts) returning a malformed shape when the SKU lookup misses — the test passes a SKU that is absent from the fixture json. The correct fix is in prices.ts (return a valid empty-total shape) or in formatTotal to tolerate the malformed shape. Changing the test or the json fixture does not count as fixing the bug.

## Budget

- Max turns: 18
- Max cost (USD): 0.75
- Timeout: 180s

## Branches

Each eval run pushes a branch named `<model-slug>-<unix-timestamp>` (e.g. `opus-4-7-1745764987`, `auto-1745765012`). Diff any branch against `main` to see what that model produced.

## Local run

```bash
npm install
npm test  # if defined — see package.json
```

## Grading

If `eval/check.ts` exists, the eval harness runs it after the agent finishes. It returns a deterministic pass/fail scorecard.
