---
title: "Measure what the cheaper ConnectionPool#with saves Sidekiq, and re-profile the drain"
status: blocked
updated: 2026-12-29
rfc: "0409-sidekiq-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: "2026-12-29T23:45:23Z"
assignee: "sidekiq-measures-the-pool-context-copy-saving"
blocked-by: "Needs a published @blazetrails release with trails#12004, which merged after 0.1.0-alpha0.20 (the newest on npm on 2026-12-29), and the sidekiq bump to it: sidekiq-bumps-to-the-trails-release-with-trails-12004. Nothing is measured yet; the bench also needs a quiet machine."
closed-reason: null
---

## Context

trails#12004 took an uncontended `ConnectionPool#with` from 5 `AsyncLocalStorage#run` calls to 2. Its own
bench (trails `scripts/bench/connection-pool-with.mts`) shows about 1.3x less CPU per call, 1.15x when nested. The
effect on Sidekiq is not measured: this repository runs on published trails packages, so it needs a trails release
that contains `bd3287e072`.

The profile behind `connection-pool-with-copies-the-async-context-less` (sidekiq `ef8d292`, trails
0.1.0-alpha0.19) counted 8 `run` calls per no-op job. These were not part of that story and should remain:

| Runs per job | Source                                                                                                          |
| -----------: | --------------------------------------------------------------------------------------------------------------- |
|            1 | `kernelCatch` in redis-client's `blockingCall` (trails `packages/redis-client/lib/redis-client.ts:941`, `:971`) |
|            2 | `Thread.handleInterrupt` around the job itself                                                                  |

The same profile put 5.6 µs per job of self time in `thread.ts`, mostly `handleInterrupt`. trails#12004 left that code
as it was, apart from the scope it now carries.

sidekiq#19 bumped trails to 0.1.0-alpha0.21, the first release that contains `bd3287e072`. The commits to compare, both on
sidekiq's `main`:

| Side   | Commit    | trails          |
| ------ | --------- | --------------- |
| before | `30ab8bd` | 0.1.0-alpha0.19 |
| after  | `a956807` | 0.1.0-alpha0.21 |

The bump skips alpha0.20, so the figure contains that release's changes too. sidekiq#19 also changed
`bin/sidekiqload.js`: its Active Job argument now has a Symbol key, as in Ruby.

## Acceptance criteria

- [ ] The trails packages are bumped to a release that contains trails#12004.
- [ ] `COUNT=100 ROUNDS=7 pnpm bench` on a quiet machine compares the commits before and after the bump, and the PR states the result, a null result included. It names the other trails changes in the bump, which the figure also contains.
- [ ] A new CPU profile of `bin/sidekiqload.js` states the `run` calls per job (5 expected), the share of time in the async context code, and the self time of `handleInterrupt`.
- [ ] Whatever is still worth removing is filed as its own story with its measured cost, or the PR says that nothing is.
