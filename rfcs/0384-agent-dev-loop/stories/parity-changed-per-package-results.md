---
title: "parity:changed records a pass per unit and skips an unchanged pass"
status: done
updated: 2026-12-16
rfc: "0384-agent-dev-loop"
cluster: parity-changed-speed
packages: [parity]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11512
claim: "2026-12-16T21:11:18Z"
assignee: "parity-changed-per-package-results"
blocked-by: null
---

## Context

`parity:changed` writes one `Result` (`{ tree, failed }`, `packages/parity/lib/changed.ts`). `pre-push.ts` `unmeasured` compares each `packages/<dir>`'s `lib`/`test`/`parity` objects with that one tree. Fixing one package and rerunning therefore re-measures every changed unit. This is the interim fix for the old path. RFC 0285's `parity-check-changed-scopes-in-process` replaces the path and leaves `changed.ts` untouched until its cutover.

## Acceptance criteria

- [ ] `Result` is keyed by unit (the name `plan()` runs, for example `actiondispatch` or `chat`). For each unit it records the unit's directories and a pass/fail flag.
- [ ] An entry is valid only if all of these inputs are unchanged since it was recorded: the tree objects of the unit's own `lib`/`test`/`parity` directories; its mixin closure as `scoped-comparison.sh` computes it; `packages/ruby-compat` and `packages/activesupport`; `packages/parity`; the root and package `parity.config.ts`; `vendor/sources.lock.json` and `vendor/sources.ts`; and `scripts/ci/scoped-comparison.sh` and `scripts/ci/bg-gates.mjs`.
- [ ] The repo-wide `reasons` and `legacy` gates, which `steps()` attaches to the first unit of a run, run on every invocation that has any changed unit, even when every unit is skipped.
- [ ] Only a recorded **pass** with a valid entry is skipped. A failure always reruns, and `--force` reruns everything.
- [ ] `pre-push.ts` maps each pushed `packages/<dir>` to its units and accepts the directory only if every one of those units has a valid pass.
- [ ] Unit tests cover a partial rerun, invalidation by a closure package, invalidation by `packages/parity`, and a failed entry that does not skip.

## Verification

On a branch touching three enrolled packages: run `pnpm parity:changed`, edit one package's `lib`, and rerun. Only that unit runs.
