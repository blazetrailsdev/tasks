---
title: "`parity-next check --changed` computes the closure from the index and runs in one process"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: runner
packages: [parity, scripts]
deps:
  - parity-check-cli-beside-the-old-bin
  - parity-fact-index-shard-store-measured
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "The operator dropped the second parity engine on 2026-12-24 (tasks#468, RFC parity-one-stack). The gates stay where they are and are improved in place."
---

## Context

`pnpm parity:changed` (`packages/parity/lib/changed.ts`) shells `scripts/ci/scoped-comparison.sh`
per changed package (`changed.ts:68`). The script calls `vendor:fetch` four times
(`scoped-comparison.sh:16,36,37,40`), derives the mixin closure with `grep`/`sed`/`jq` over
`include`/`extend`/`prepend` lines and `@inlinedFrom` tags (`:22-35`), and starts a process per gate
(`:54-85`). It names three gates it cannot scope (`:47-51`). Shared packages need `--full`
(`changed.ts:21`, `:108-116`), and a scoped run leaves scoped manifests on disk (`changed.ts:53-57`).
Two stories record the resulting disagreements: `parity-changed-full-unscoped-reads-scoped-rails-manifest`
(done) and `parity-changed-scoped-run-disagrees-with-ci-and-unscoped-gates` (draft).

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] `--changed` takes the changed files against the merge-base with `origin/main` (tracked and untracked, as `changed.ts:77-82`), maps them to packages, and widens the scope through the index: the include graph and `@inlinedFrom` tag facts for the mixin closure, and `call` facts for the callers of a changed shared package.
- [ ] Only the shards in that closure are loaded or re-extracted; every affected gate runs in the one process.
- [ ] The closure the index computes is a superset of the closure `scoped-comparison.sh:22-35` computes, for every enrolled package (tested by running both).
- [ ] A scoped run writes nothing a later unscoped run reads as complete (tested: scoped run, then full run, equals a full run from a clean cache).
- [ ] `parity-next verify --changed` diffs the scoped run against `scoped-comparison.sh` for the same package.
- [ ] `changed.ts` and `scoped-comparison.sh` are unchanged.

## Definition of done

Shelling out to `scoped-comparison.sh` or to `pnpm` from the new path does not close this story.
