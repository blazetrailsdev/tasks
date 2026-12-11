---
title: "Examples Type Check stops repeating Build & Type Check's install and build"
status: in-progress
updated: 2026-12-11
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11353
claim: "2026-12-11T15:30:12Z"
assignee: "adapter-lock-fallback-thread-arm-and-overlap"
blocked-by: null
closed-reason: null
---

## Context

Follow-up from trails#11281, which replayed 98 merged PRs through the CI gates. This is CI cost work, not a failure; it is filed here because no CI-cost RFC is active (0028 and 0157 are closed). Rehome it if one opens.

`.github/workflows/ci.yml` job `examples-typecheck` (Examples Type Check) does its own checkout, `pnpm install`, `cache-build` restore and `pnpm build` before type-checking each `examples/*` app, the guides and the website playground. Job `build` (Build & Type Check) does the same install and build first. On a PR that changes package source the build cache cannot hit (see the closed story `build-cache-cannot-hit-on-source-changing-pr` in 0157), so both jobs compile the workspace. The job also has no `needs.changes` gate of its own: it gates inside a step on `git diff HEAD^1 HEAD` matching `^(packages|examples|scripts/guides-typecheck)/`, so it always starts a runner and bills a minute even when it does nothing.

## Acceptance criteria

- Decide between folding the examples, guides and playground type checks into Build & Type Check as later steps, or keeping the job and handing it the `dist/` Build & Type Check produced, and implement the one that removes the second install and build.
- Move the job's gate to a job-level `if:` on a `changes` output so a PR that touches none of `packages/`, `examples/`, `scripts/guides-typecheck/` starts no runner; update the `ci` aggregator and the Gate reference in `scripts/ci-suite-coverage.test.ts` to match.
- An examples type error still fails CI with the app named.
- Report billed minutes for the two jobs before and after on a package-source PR.
