---
title: "Baseline: per-gate wall time and peak memory for scoped and full runs of today's gate stack"
status: in-progress
updated: 2026-12-09
rfc: "0285-parity-rearchitecture"
cluster: measure
packages: [parity]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11295
claim: "2026-12-09T13:59:29Z"
assignee: "parity-baseline-wall-time-and-memory"
blocked-by: null
closed-reason: null
---

## Context

The RFC's performance targets are relative to today's cost, and today's cost is not recorded
anywhere per gate. `scripts/ci/bg-gates.mjs summary` prints per-gate timings for a CI run
(`.github/workflows/ci.yml:2945-2947`, `scripts/ci/scoped-comparison.sh:98`) but not memory, and
nothing measures a local run. Three spot measurements exist from 2026-12-08: `JSON.parse` of
`ts-api.json` is 755 ms and leaves 416 MB RSS, `rails-api.json` is 728 ms, and
`packages/parity/lib/api-compare/orchestrate.ts:12-16` cites ~1.7 s per tsx cold start.

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] A script under `packages/parity/lib/engine/bench/` runs each gate of the existing stack as CI runs it (the specs at `ci.yml:2550-2573` and the steps at `:2577-2839`) and as `scoped-comparison.sh:54-85` runs it, and records wall time and peak RSS per gate (`/usr/bin/time -v` or `process.resourceUsage()` of the child).
- [ ] It is run three times each for: full, scoped to `activerecord`, scoped to `thor`; cold cache and warm cache. `ruby-compat` is not measured scoped: `scripts/ci/scoped-comparison.sh ruby-compat` refuses it ("has no vendored lib path, so it is not enrolled in the compare tooling and cannot be compared alone"), so today's stack has no scoped run of it to baseline.
- [ ] The medians are committed as `packages/parity/lib/engine/bench/baseline.json` with the commit, Node version, machine and date, and summarised in a table added to the RFC's Motivation.
- [ ] The script can be re-run against the new runner later and prints old against new per gate.

## Definition of done

The script and a first `baseline.json` land, with the load average at measurement time recorded in the file and stated in the PR body. The shared agent host is always loaded, so its numbers are a reference, not the comparison point: the baselines the cutover criteria compare against (RFC § "Side-by-side build, then cutover") are measured on the rig.

## Notes

Do not run the whole test suite to produce this; it measures parity gates only.
