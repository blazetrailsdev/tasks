---
title: "Count upstream changes outside libPath in the bump dry run's report"
status: draft
updated: 2026-12-29
rfc: "0284-npm-dependency-upgrades"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The Upstream drift issue labels a finished dry run `empty` when it has no seed row and no red gate (`labelOf`, `scripts/deps/dry-runs.ts`). The report behind it counts upstream changes only under each package's `libPath` (`numstat(activeRoot, candidateRoot, pkg.libPath, env)` in `packages/parity/lib/bump-dry-run/dry-run.ts`), so upstream changes elsewhere in a ported gem are not counted or mentioned.

devise-i18n v1.12.1 → v1.16.1 shows it. Its committed report (`vendor/devise-i18n/bump-ledger/reports/devise-i18n-v1.12.1-v1.16.1.2026-12-24.json`) has 1 file and 1 line changed, no seed row and no red gate, so the label is `empty` and `estimatedLines` gives 213. trails#11819 changed 773 lines outside `*.lock.json` and the generated locales, among them the ported views under `packages/devise-i18n/app/views/`. The gem's `app/` and locale files are outside its `libPath`, `lib/devise-i18n` (`vendor/sources.ts:1860`).

This is parity tooling with no Rails counterpart.

## Acceptance criteria

- The report records, per source, the upstream files and lines that change outside every package's `libPath` and `testPath`.
- The Upstream drift issue shows that count, so an `empty` row with unmeasured upstream changes is told apart from one with none.
- `estimatedLines` either counts those lines or its doc says why not. The figures in its doc are recomputed on their stated basis, and the `labelOf` tests still hold for the committed reports, which lack the new field.
