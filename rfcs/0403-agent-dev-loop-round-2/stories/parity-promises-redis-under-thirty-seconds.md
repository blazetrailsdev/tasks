---
title: "parity-promises-redis-under-thirty-seconds"
status: done
updated: 2026-12-29
rfc: "0403-agent-dev-loop-round-2"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12031
claim: "2026-12-29T17:45:54Z"
assignee: "parity-promises-redis-under-thirty-seconds"
blocked-by: null
closed-reason: null
---

## Context

RFC 0403's target is a bare `pnpm parity:promises` under 30s with one changed package the size of thor or redis. The re-run of 2026-12-28 (load average 34 to 48, 24-core host) measured `pnpm parity:promises <package>`, two runs each:

| package | wall         | CPU      | `.ts` files | lines  |
| ------- | ------------ | -------- | ----------- | ------ |
| thor    | 28.8s, 35.1s | 43s, 48s | 95          | 19,673 |
| redis   | 64.8s, 58.8s | 63s, 60s | 151         | 37,948 |

On 2026-12-21 redis took 23.4s with 84 files and 14,731 lines, so the package has grown 2.6 times. Its run uses about one CPU for its whole length, so an idle host alone is unlikely to bring it under 30s. `measure` (`packages/parity/lib/promise-count.ts:398`) spreads batches of packages over child processes, but one package is always one process. What the time goes to has not been profiled.

## Acceptance criteria

- [ ] A CPU profile of `pnpm parity:promises redis` says how the time splits between building the TypeScript program and the rules in `RULES`, and the PR body records it.
- [ ] `pnpm parity:promises redis` finishes in under 30s at a load average under 15, or the PR body shows from the profile what stops it and proposes a target by package size.
- [ ] The counts for every package are the same before and after, checked with `--all`.
- [ ] `--all` stays under 9 minutes (380s on 2026-12-28).
