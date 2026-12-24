---
title: "New engine: the api compare (public, privates) as a gate over the index"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: gates
packages: [parity]
deps:
  - parity-fact-index-ts-facts-from-one-program
  - parity-fact-index-ruby-facts
  - parity-equivalence-harness-diffs-old-and-new
  - parity-gate-definition-and-ratchet-kinds
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "The operator dropped the second parity engine on 2026-12-24 (tasks#468, RFC parity-one-stack). The gates stay where they are and are improved in place."
---

## Context

`packages/parity/lib/api-compare/compare.ts` is 7,948 lines. It reads both manifests
(`:4811-4812`), pairs Ruby and TS files and members, and prints the per-package table the stats sync
parses (`:7740`), the data-layer and AR-closure lines (`:7830-7883`) and `Overall` (`:7898`). CI runs
it three times: public (`.github/workflows/ci.yml:2579`), `--privates` (`:2581`) and `--calls`
(`:2607`). Its pairing logic is the heart of every downstream gate.

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] The pairing (which Ruby file and member a TS file and member match, with the conventions from the loaded config) is exposed as index queries, reusing `compare.ts`'s pure functions by import where they are pure and moving none of them.
- [ ] Gates `api:compare` and `api:compare:privates` produce per-package matched, total, files and missing-member findings.
- [ ] `parity-next verify api:compare api:compare:privates` reports zero diff on the full repo, including every per-package number in the contract suite's `ContractValues`, hyphenated packages included.
- [ ] The new path writes its numbers as structured data; it prints no line in the format `parse` functions under `lib/sync-stats/` match.
- [ ] `compare.ts` is unchanged.

## Definition of done

A zero diff on the fixture config root alone does not close this story; the PR body carries the full-repo `verify` output.

## Notes

This is the largest port and may not fit one PR. Ship the pairing queries plus `api:compare` first and file the privates half as a new story if it does not fit; do not open a second PR yourself.
