---
title: "New engine: drift, moves, skip-story conflicts and the api build check"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: gates
packages: [parity]
deps:
  - parity-engine-compare-gate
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

Four smaller commands read the manifests and are not covered by another story: `drift.ts`
(`parity:api:drift`, reads both manifests at `:219-220`), `moves.ts` (`parity:api:moves`),
`story-skip-conflicts.ts` (`parity:skips:stories`) and `build.ts` (`parity:api:build`, the JSDoc tag
parse check) (`packages/parity/lib/commands.ts:22`, `:25`, `:135-136`). The RFC's command disposition
table assigns each to this story.

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] Gates or reports `api:drift`, `api:moves`, `skips:stories` and `api:build` over the index.
- [ ] Zero diff in `parity-next verify` for the four on the full repo.
- [ ] After this story every row of the RFC's command disposition table marked `port` names a story that is `done` or in progress; the PR body lists any command found unassigned.
- [ ] The old modules are unchanged.
