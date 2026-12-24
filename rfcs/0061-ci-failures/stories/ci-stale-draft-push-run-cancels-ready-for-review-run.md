---
title: "CI: a push's draft run cancels the ready_for_review run and leaves the PR blocked"
status: done
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11789
claim: "2026-12-24T02:42:07Z"
assignee: "ar-i18n-test-leaks-replaced-backend"
blocked-by: null
closed-reason: null
---

## Context

A PR can be marked ready and never get a `CI` check. `.github/workflows/ci.yml:62-63` puts every `pull_request` run of a branch in one concurrency group with `cancel-in-progress`. A push followed at once by `gh pr ready` starts two runs, and the `synchronize` run can start second. Its payload still says `draft: true`, so it cancels the `ready_for_review` run, runs the light lanes and reports `CI (draft)`. The merge rule needs `CI`, so the PR stays `BLOCKED` with no failure and no event left to start the suites.

Seen on trails#11687, commit `fc263cfb8b`: run 50916134290 was cancelled three seconds after it started by run 50916137033, which passed as `CI (draft)`. Nobody noticed for over an hour. `gh run rerun` on the cancelled run started the full suites.

## Acceptance criteria

- [ ] A push and a `ready_for_review` within seconds of each other, in either order, end with one full run that reports `CI`.
- [ ] No path posts a passing `CI` without its lanes having run.
- [ ] A test in `scripts/ci-suite-coverage.test.ts` or `scripts/ci/plan.test.mjs` pins the rule.
