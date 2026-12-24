---
title: "Runner: declarative gate definitions with mark, baseline-rows and merge-base-count ratchets"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: runner
packages: [parity]
deps:
  - parity-fact-index-schema-and-query-api
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "The operator dropped the second parity engine on 2026-12-24 (tasks#468, RFC parity-one-stack). The gates stay where they are and are improved in place."
---

## Context

Each gate today implements its own argument parsing, scoping, ratchet comparison, `--tighten`,
`--report` and output. `packages/parity/lib/commands.ts:19-169` lists 82 commands, 9 of them
`:tighten`, 5 `:report`, 2 `:ci`, 2 `:reseed`. The three ratchet contracts are:

- only-shrink marks under `packages/<pkg>/parity/*-mark.json`, read and written through
  `packages/parity/lib/api-compare/baseline-json.ts:123` and `:150`;
- baseline rows with a reviewed `reason` (`call-mismatch-baseline.ts`, `call-args-baseline.ts`);
- a per-file count against the merge-base (`packages/parity/lib/send-count.ts:157`,
  `api-compare/lint-naming-shape.ts:247`), with the base resolved by `main-artifact.ts:59-146`.

`api-compare/scope.ts:9-43` holds the scoping rules, including the refusal of `--write` and
`--tighten` under `--package` (`:13-16`).

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] `defineGate({ id, facts, scope, ratchet, check })` as in RFC § 3, with `ratchet.kind` one of `mark`, `baseline-rows`, `merge-base-count`, `none`.
- [ ] The runner loads the index once, resolves the scope, runs every requested gate in one process, and applies the ratchet: over, stale and converged verdicts for `mark` and `baseline-rows`; per-file comparison against the base for `merge-base-count`.
- [ ] `tighten`, `report` and `list` are runner features driven by the definition; a gate module contains no argument parsing.
- [ ] No reseed: the runner has no code path that bulk-writes a baseline, and `tighten` under a scope is refused. Both are tested.
- [ ] The runner reads and writes the existing register files in their existing format and location, byte-identical after a no-op `tighten` (tested against a copy of a real mark file and a real baseline shard).
- [ ] Output is rendered three ways from one finding list: human text, `--json`, and GitHub annotations under `GITHUB_ACTIONS`.
- [ ] Two toy gates, one per ratchet family, prove the runner in tests; no real gate is ported here.

## Definition of done

A `--write` or `--reseed` flag, under any name, does not close this story.
