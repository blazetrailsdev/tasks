---
title: "parity:changed stops early when the gate that failed last time fails again"
status: in-progress
updated: 2026-12-30
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12047
claim: "2026-12-30T00:15:39Z"
assignee: "dead-port-gate-caches-its-parse-per-file"
blocked-by: null
closed-reason: null
---

## Context

`runSchedule` (`packages/parity/lib/changed.ts`) runs every step past a failure, so a `parity changed` rerun whose fix did not work still pays for the unscoped compare and every other unit before it says so. In one week of agent transcripts 123 of the 322 runs that followed a failed one failed again.

A prototype worked, with unit tests and one real run: with `class-paths` still failing on `responders`, `parity changed --full` stopped with 9 steps not run. That run still took 215s on a loaded machine, so the gain is smaller than that of the cache stories, and `parity:changed` is optional since trails#11997. Its shape:

- `UnitResult` also records `failedGates`, the unit's own gates that failed (`gateFailures(gateDir(unit), unit)`).
- `Schedule` gains `again`: the units with recorded `failedGates`, run in the pool before `first`.
- After `again`, the run ends if a gate that failed last time failed again. A different failure does not end it.
- A unit that did not run keeps its recorded entry. `--force` reorders nothing and never ends early.

## Acceptance criteria

- A rerun starts with the units a gate of their own failed last time, and ends there when one of those gates fails again, saying how many steps did not run.
- A rerun whose fix holds runs each step once, with no extra work.
- An early end records no pass for a unit that did not run.
- `docs/parity-gates.md` § "The local check" describes it.
