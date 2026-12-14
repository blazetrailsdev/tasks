---
title: "One command checks every hand-kept package list"
status: blocked
updated: 2026-12-14
rfc: "0380-ci-and-dev-time-round-3"
cluster: null
packages: ["scripts"]
deps:
  - remaining-guard-lists-are-read-from-the-tree
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11418
claim: "2026-12-14T01:13:21Z"
assignee: "changed-code-runs-the-tests-of-its-dependents"
blocked-by: "Waiting on remaining-guard-lists-are-read-from-the-tree, which derives the last four lists. trails#11418 ships the one command and the list of lists that cannot be derived."
closed-reason: null
---

## Context

The trace on trails#11411 gave each of 120 randomly sampled failed CI runs (of the 476 failed PR runs from Nov 29 to Dec 12) one root cause from its logs. In 14 of them the root cause was a list that a guard test compares with the tree: `vendor/sources.test.ts`, `scripts/package-size/side-effects.test.ts`, `scripts/ci-suite-coverage.test.ts`, `packages/parity/test/config.test.ts`, the per-gate enrollment lists. Most come from adding a package or a top-level module, and each list is discovered one CI run at a time. Seven of these guard files together took 39s locally on a loaded host, but no command or document names the set.

Runs: 46291799577 46448470110 46570950654 46696994038 46916801932 47703562632 47814022318 47839039493 47908340168 48637183268 48637514422 48832718449 48847609237 48925553288

## Acceptance criteria

- [ ] One documented command runs every guard that compares a hand-kept list with the tree, and nothing else. State its time.
- [ ] A guard whose list can be read from the tree is derived instead of kept by hand. List the ones that cannot be.
- [ ] Adding a package in a scratch branch and running that command reports every list at once.
