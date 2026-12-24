---
title: "New engine: the call-argument gate (`parity:api:calls:args`) over the index"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: gates
packages: [parity]
deps:
  - parity-engine-calls-gate
deps-rfc: []
est-loc: 550
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "The operator dropped the second parity engine on 2026-12-24 (tasks#468, RFC parity-one-stack). The gates stay where they are and are improved in place."
---

## Context

`parity:api:calls:args` is `packages/parity/lib/api-compare/lint-call-args.ts` (reads
`ts-api.json` at `:102`, `:310`), with the naming arm enrolled by `NAMING_ENROLLED_PACKAGES` (`:111`,
from `parity.config.ts:47`), a report (`report-call-args.ts`) and a chained `:reseed`
(`packages/parity/lib/commands.ts:42-43`, `:53-59`). The advisory total is printed at
`compare.ts:7934`.

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] Gate `api:calls:args` is a `baseline-rows` gate over `callArgs` facts; the naming arm reads the enrollment from the loaded config and declares it, so the runner can report which packages it covered.
- [ ] Zero diff in `parity-next verify api:calls:args` on the full repo; the whole-repo compared and mismatched counts equal `Call args (advisory): …`.
- [ ] `@missingRailsArgs` and `@missingRailsName` receipts are honoured from `tag` facts.
- [ ] The old gate and its baselines are unchanged.
