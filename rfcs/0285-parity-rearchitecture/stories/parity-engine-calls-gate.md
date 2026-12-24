---
title: "New engine: the call-set gate (`parity:api:calls`) over the index"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: gates
packages: [parity]
deps:
  - parity-engine-compare-gate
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

`parity:api:calls` is `packages/parity/lib/api-compare/lint-call-mismatches.ts`, over the
`call-mismatches-exclude` and `call-mismatches-unreviewed` registers, with `--tighten`, `--report`,
`--unreviewed` and a chained `:reseed` (`packages/parity/lib/commands.ts:40-41`, `:60-63`, `:74-84`). It
reads `ts-api.json` (`lint-call-mismatches.ts:345`, `:949`) and the skeletons `compare.ts --calls`
wrote. `lint-calls.ts:84` builds its own program. CI also runs a `--write` drift check
(`.github/workflows/ci.yml:2760-2771`). The advisory total the sync parses is printed at
`compare.ts:7928`.

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] Gate `api:calls` is a `baseline-rows` gate over the `call` facts; it builds no program.
- [ ] Its verdicts (new mismatch, stale row, unreviewed row) equal the old gate's on the full repo: zero diff in `parity-next verify api:calls`.
- [ ] The whole-repo matched and total equal the numbers in `Calls (advisory): …` for the same tree.
- [ ] `@missingRailsCall` receipts and `SKIP_CALLS` are honoured from `tag` facts and the loaded config.
- [ ] The baseline-drift check is expressed as a runner verdict (a committed baseline that differs from what the gate would hold), with no bulk write.
- [ ] The old gate and its registers are unchanged.
