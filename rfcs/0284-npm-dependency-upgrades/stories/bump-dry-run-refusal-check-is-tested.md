---
title: "Test the bump dry run's refusal check in steps.ts"
status: in-progress
updated: 2026-12-29
rfc: "0284-npm-dependency-upgrades"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12012
claim: "2026-12-29T10:15:34Z"
assignee: "bump-dry-run-refusal-check-is-tested"
blocked-by: null
closed-reason: null
---

## Context

trails#11981 made `must` (`packages/parity/lib/bump-dry-run/dry-run.ts:175-181`) throw when a command prints `REFUSING to gate`. The citation fix is called with accepted exits `[0, 1]`, and a gate that refuses its input exits 1, the same as a gate with findings. Before that change a refusal passed silently, and the run died later on a missing `body-hashes.json`.

Review of trails#11981 left three points that merged unfixed:

- The refusal arm has no test. `dry-run.ts` does I/O on import, so the predicate needs to sit in `packages/parity/lib/bump-dry-run/steps.ts`, the tested module.
- The older-pairs assertions at the end of `packages/parity/test/api-compare/stale-artifact-gates.test.ts` sit in `it("inlined-from gate passes right after --fix has rewritten a source")`, which describes another case.
- The doc on `must` (`dry-run.ts:173`) says only that it throws on a non-zero exit or one outside `ok`.

This is parity tooling with no Rails counterpart.

## Acceptance criteria

- A predicate in `steps.ts` decides whether a command failed: an exit outside `ok`, a stack trace, or a gate's refusal. `must` uses it.
- `packages/parity/test/bump-dry-run/steps.test.ts` shows that a refusal with an accepted exit 1 fails, and that ordinary findings with exit 1 do not.
- The older-pairs assertions have their own `it`; the existing test keeps its name.
- The doc on `must` says that a refusal throws even when its exit code is accepted.
