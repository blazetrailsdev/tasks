---
title: "The root build runs its template steps concurrently"
status: in-progress
updated: 2026-12-14
rfc: "0380-ci-and-dev-time-round-3"
cluster: build-time
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11411
claim: "2026-12-13T23:33:14Z"
assignee: "non-opt-in-label-starts-no-ci-run"
blocked-by: null
closed-reason: null
---

## Context

`package.json:8` (`build`) runs tzinfo's `build:data`, `tsc --build`, 14
`build:templates` steps and two data steps (`mail build:values`,
`mini-mime build:db`), in that order, joined by `&&`.
In sampled PR build logs the template steps add a median 31–37s, and they run
even when the build cache hits. `main` averaged about 31 `pnpm build` steps per
run in the week of Dec 7.

Most of the steps start `trails-tsc-views` one to three times each. The
packages write to their own `dist/`, but three things need checking before
running them together: `turbo` and `lexxy` also build `app/views` in place,
`trailties` and others may read another package's output, and two processes can
share a cache directory. `build-templates-atomic-write` is the earlier work on
concurrent writes.

## Acceptance criteria

- [ ] Time each step alone and put the table in the PR body, separating process
      start-up from compile time.
- [ ] The steps run concurrently, or in one process if start-up dominates. A
      failing step still fails `pnpm build` and names its package.
- [ ] `dist/` is byte-identical to a serial build, over all packages, from a
      clean tree and from a tree already built.
- [ ] The template part of `pnpm build` is under 15s at the median in the PR's
      own CI runs.

## Definition of done

Skipping the steps on a cache hit counts only if the cache key covers every
template and `USAGE` file the steps read.
