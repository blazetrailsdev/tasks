---
title: "New engine: the advisory reports as `parity-next report`"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: gates
packages: [parity]
deps:
  - parity-engine-calls-gate
  - parity-engine-call-args-gate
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

Seven commands only report: `report-call-args.ts`, `report-ruby-compat.ts`,
`report-structural-duplicates.ts`, `report-arms.ts`, `report-duck-type-instanceof.ts`,
`report-key-reads.ts` and `lint-call-mismatches.ts --report`
(`packages/parity/lib/commands.ts:41-52`, `:64-66`). Four of them re-parse `ts-api.json`
(`report-call-args.ts:129`, `report-ruby-compat.ts:236`, `report-structural-duplicates.ts:159`), and
two parse sources themselves.

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] Each report is a `ratchet: none` gate whose findings `parity-next report <gate>` renders as the table the old command prints.
- [ ] `parity-next verify` compares each report's rows to the old command's output on the full repo: zero diff.
- [ ] The key-reads facts `extract-key-reads.rb` produces are in the index.
- [ ] The old modules are unchanged.
