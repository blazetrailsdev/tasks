---
title: "The parity gates run on the tree that is pushed"
status: done
updated: 2026-12-14
rfc: "0380-ci-and-dev-time-round-3"
cluster: null
packages: ["scripts"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11418
claim: "2026-12-14T01:13:21Z"
assignee: "changed-code-runs-the-tests-of-its-dependents"
blocked-by: null
closed-reason: null
---

## Context

The trace on trails#11411 gave each of 120 randomly sampled failed CI runs (of the 476 failed PR runs from Nov 29 to Dec 12) one root cause from its logs. The largest cause, 34 runs, is a parity ratchet failing on the PR's own change: extra surface, call mismatches, exports, missing throws, assertions, receipt tags. All but two (naming-shape and the receipt audit) are gates that `pnpm parity:changed` already runs (`scripts/ci/scoped-comparison.sh`), so the check exists and was not run on the pushed tree. One package took 19s on a loaded host; agent transcripts show a median of 76s for the whole command.

Nothing runs it: `.husky/` holds only `pre-commit` (`pnpm lint-staged`). Over all 476 runs, the comparison job failed in 258.

Related: `parity-changed-slowdown-is-explained` (why it is slow), `parity-changed-scoped-run-disagrees-with-ci-and-unscoped-gates` (false reds, which would block a push wrongly), `parity-check-changed-scopes-in-process` (its replacement).

Runs: 46204712102 46225445671 46231215152 46297345588 46332717524 46341904187 46462346084 46675596976 46752848030 46759689394 46769997316 46876986297 47157156135 47371909385 47438944423 47541631858 47545932089 47564233033 47578542236 47640326422 47827277355 47864270490 48150260180 48185240474 48198550310 48447189143 48449882436 48560071059 48585454826 48666385684 48699333840 48803485955 48863781157 48886094975

## Acceptance criteria

- [ ] `pnpm parity:changed` also runs the naming-shape gate and the receipt audit.
- [ ] A push that changes `packages/*/lib` or `packages/*/test` of an enrolled package runs it, or is told it has not run on this tree. Decide between a `pre-push` hook and a recorded result that the hook only checks, from the measured time and the false-red rate.
- [ ] Two weeks later, count the runs of this cause again by the same method.
