---
title: "System Tests (chromium) is cancelled at its 20 minute limit on a slow runner"
status: done
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11789
claim: "2026-12-24T02:42:07Z"
assignee: "ar-i18n-test-leaks-replaced-backend"
blocked-by: null
closed-reason: null
---

## Context

`System Tests (chromium)` (`.github/workflows/ci.yml:1021`, `timeout-minutes: 20` at `:1025`) was cancelled at its limit on trails#11770, run 51453786082 attempt 1, job 159001923560, on 2026-12-23. No test and no smoke check failed. The last smoke check logged at 22:51:28.50 and the job was cancelled at 22:51:29.19, while `packages/website/playground/scripts/smoke.mjs` was closing the browser in its `finally`.

Every long step was about 1.5x slower than on main's run of the same evening, which points at a slow runner and not a hang:

| Step                                                      | Cancelled run    | Main run 51454616950 |
| --------------------------------------------------------- | ---------------- | -------------------- |
| `pnpm vitest run --project system`                        | 150s             | 98s                  |
| Boot the browser playground                               | 822s             | 551s                 |
| Boot the browser playground without regex modifier groups | 192s (cancelled) | 142s                 |
| Whole job                                                 | 1212s            | 843s                 |

Four other passing main runs from 2026-12-23 and 2026-12-24 (51447881058, 51441977648, 51474315916, 51474412515) took 863s, 976s, 980s and 684s. A 980s job has only about 220s left, so a runner 1.25x slower than that one is enough to cancel it.

It has happened before: trails#11692, run 50945411172, on 2026-12-21, also at 20 minutes with no failing test and every step about 1.45x normal.

`playground-smoke-boot-steps-regressed-to-ten-minutes` (done, trails#11340) set a target of at most 5 minutes for the two smoke steps together. In the five passing runs above they took 515s to 812s.

## Acceptance criteria

- `System Tests (chromium)` finishes inside its limit on a runner 1.5x slower than normal, shown by step timings from at least five runs in the PR body.
- The PR first looks for time to remove: the "Boot the browser playground" step also builds (`tsc --build`) and installs chromium, and it is about 60% to 70% of the job. Splitting the playground steps into their own job is one option. If the limit is raised instead, the PR says why.
- No smoke check or system test is dropped without naming the check that still covers it.
- The PR states which of the checks added since trails#11340 account for the smoke's growth past that story's 5 minute target.
