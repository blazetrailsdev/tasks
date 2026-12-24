---
title: "Baseline: re-measure the gate stack on the rig and make it the cutover comparison point"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "The operator dropped the second parity engine on 2026-12-24 (tasks#468, RFC parity-one-stack). The gates stay where they are and are improved in place."
---

## Context

`packages/parity/lib/engine/bench/baseline.json` (trails#11295) was measured on the shared agent host at a 1-minute load average of 5.0 to 28.7 on 24 cores. `parity-baseline-wall-time-and-memory`'s definition of done was amended (tasks `add99f6ed`): those numbers are a reference, and the baselines the cutover criteria compare against (RFC § "Side-by-side build, then cutover", criterion 3, and the post-cutover targets) are measured on the rig. The RFC Motivation table says so (`f0bd19556`).

The bench is `pnpm exec tsx packages/parity/lib/engine/bench/bench.ts`; with no arguments it runs full, `activerecord`, `thor` and `ruby-compat` (the last is refused by `scoped-comparison.sh` and skipped), three reps, cold and warm, and writes `baseline.json`. A full run needs a clean tracked tree and restores it afterwards.

## Acceptance criteria

- [ ] `bench.ts` is run on the rig against a trails `main` commit, with no other load on it, and the resulting `baseline.json` is committed with its commit, Node version, machine and load average.
- [ ] The RFC 0285 Motivation table ("What the gate stack costs today") is replaced with the rig's medians and names the rig.
- [ ] The cutover criteria name this file as the comparison point.
