---
title: "Launch gate: vendor/rails is at the latest 8.1 tag and its bump ledger is empty"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: parity
packages: ["parity"]
deps:
  [write-the-retrospective-and-scope-the-rails-8-1-upgrade, launch-capture-8-0-5-2-parity-baseline]
deps-rfc: []
est-loc: 0
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC 0191 § 8 measured `v8.0.2` → `v8.1.4`: 728 DRIFT / 125 STALE pins in 288 files, 1,239 tests added, 13 gates red at the flip. `v8.1.4.1` is the highest tag on 2026-12-03. The 8.1 RFC is written by `write-the-retrospective-and-scope-the-rails-8-1-upgrade`.

## Acceptance criteria

- [ ] `vendor/sources.ts` pins rails at the 8.1 target the 8.1 RFC chose.
- [ ] `packages/parity/lib/bump-ledger/rails.json` and `rails.tests.json` are empty.
- [ ] A fresh parity run shows the data layer at ≥ 99.5% methods and tests, and no package below its figure in `baseline-8.0.5.2.json`.
- [ ] A tracking story: no code. Closed by the owner, citing that parity run, once the 8.1 RFC closes.
