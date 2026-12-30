---
title: "Reports stay readable on a large app"
status: draft
updated: 2026-12-30
rfc: "0478-app-parity-on-large-apps"
cluster: app-tooling
packages: [app-parity]
deps: [app-parity-fixture-with-large-app-idioms]
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The detail output has no limit. `plan gems` joins every call site of a gem in a level into
one line (`detailLines`, `packages/app-parity/lib/gem-order.ts:226`), which reaches
hundreds of thousands of characters. `--readiness --missing` does the same for each
unresolved name (`packages/app-parity/lib/readiness.ts:556`), and `--level tests` prints a
line for each example.

## Acceptance criteria

- [ ] A list of call sites prints the first five and `and N more`.
- [ ] `--readiness --missing` orders names by count, prints the first 50 of each kind in a
      level, and says how many are left out.
- [ ] `--all` prints everything. `--json` is always complete.
- [ ] No line of the default output is longer than 500 characters on the generated app.
- [ ] The README documents the limits and `--all`.
