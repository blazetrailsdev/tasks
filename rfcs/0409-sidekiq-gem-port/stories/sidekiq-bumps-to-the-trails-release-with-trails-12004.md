---
title: "Bump sidekiq to the first trails release that contains trails#12004"
status: blocked
updated: 2026-12-30
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-setup
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: "2026-12-30T02:45:13Z"
assignee: "sidekiq-bumps-to-the-trails-release-with-trails-12004"
blocked-by: "Waits for the operator to cut the trails release after 0.1.0-alpha0.20 (the newest on npm on 2026-12-29). trails main has the three fixes (bd3287e072, 7445e8195b, ddf21d2bb1); no tag contains them. Nothing is changed in sidekiq yet. When it is on npm: take the bump pull request trails-release.yml opens, carry over the constant-residue and README commits of sidekiq#18, cherry-pick 58453f2 (the transactionalPushBang port, unpushed, on local branch trails-0.1.0-alpha0.20), add the PERMANENT receipt at session in lib/sidekiq/web/action.ts, then close sidekiq#18."
closed-reason: null
---

## Context

trails#12004 (`bd3287e072`, 2026-12-29) makes two async context runs per `ConnectionPool#with`, down from five. It merged after `0.1.0-alpha0.20` (2026-12-28), the newest release on npm on 2026-12-29, so no published `@blazetrails/*` build has it. sidekiq's `main` pins `0.1.0-alpha0.19` (`package.json`).

`sidekiq-measures-the-pool-context-copy-saving` needs it.

sidekiq#18 bumps to `0.1.0-alpha0.20` and is held: its `Rails API/Test Comparison` job fails on two gates that needed fixes in trails. Those fixes, trails#12020 and trails#12025, also merged after alpha0.20, so the same release carries all three. sidekiq#18's body lists what the bump then still needs in this repository: the receipt at `session` in `lib/sidekiq/web/action.ts`, and the `transactionalPushBang` branch for ActiveRecord before 7.2, which is written but not pushed.

Cutting the release is the operator's step. Once it is on npm, `.github/workflows/trails-release.yml` opens the bump pull request by itself.

## Acceptance criteria

- A `@blazetrails/*` release that contains trails#12004, trails#12020 and trails#12025 is on npm.
- Every `@blazetrails/*` version in sidekiq's `package.json` is that release on `main`, with CI green, and sidekiq#18 is updated to it or closed in its favour.
- `sidekiq-measures-the-pool-context-copy-saving` is unblocked, and is told the commits before and after the bump.
