---
title: "The boot-graph check fails when any package loads more modules at boot"
status: draft
updated: 2026-12-25
rfc: "0332-parity"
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

`scripts/boot-graph/measure.mts` sets a failing exit code only when a
`ruby-compat` mark rises, when `scc-map.json` is stale, or when `ruby-compat`
loads more modules than its row allows (the last check compares `rcLoaded` with
`committed.packages["ruby-compat"]`). Every other package's count, `total` and
`appTarget` are only printed under "Diff against baseline.json", so they drift
with CI green.

They have drifted. Measured on the merge of main at `a04009d6c2` into
trails#11844, after `pnpm build`, against `scripts/boot-graph/baseline.json`:

- `nokogiri` 54 → 64
- `tzinfo` 40 → 47
- `trailties` 66 → 65
- `total` and `appTarget` 1813 → 1829

None of it is from trails#11844, whose only row is `rack` 38 → 39. Which commits
added the nokogiri and tzinfo modules has not been traced.

## Acceptance criteria

- The modules nokogiri and tzinfo added to app boot are each traced to an import,
  and an import boot does not need is removed or made lazy.
- `baseline.json` matches a fresh measurement of main.
- `measure.mts` exits 1 when any package's row, or `total`, rises above the
  baseline, and a test covers it.
- `docs/parity-gates.md`, "Package size and boot graph", describes the wider check.
