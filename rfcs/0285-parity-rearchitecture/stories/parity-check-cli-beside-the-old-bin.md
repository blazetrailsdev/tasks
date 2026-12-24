---
title: "CLI: `parity-next check | report | tighten` as a separate bin beside the existing one"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: runner
packages: [parity]
deps:
  - parity-gate-definition-and-ratchet-kinds
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "The operator dropped the second parity engine on 2026-12-24 (tasks#468, RFC parity-one-stack). The gates stay where they are and are improved in place."
---

## Context

The existing bin is `packages/parity/bin/parity.js` (105 lines), which dispatches the names in
`packages/parity/lib/commands.ts`. It stays authoritative until cutover, so the new commands need a
surface that cannot collide with it (RFC § 5).

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] A second bin, `parity-next`, is added to `packages/parity/package.json`. It has `check [--changed | --package <pkg>]… [gate…]`, `report [gate…]`, `tighten [gate…]`, `verify`, and `--help` generated from the gate definitions.
- [ ] `bin/parity.js`, `lib/commands.ts` and the root `package.json` scripts are unchanged; no root `parity:*` script calls `parity-next`.
- [ ] `check` exits 0 with no finding outside its ratchet, 1 with one, 2 on a usage or internal error; `--json` output has a documented, versioned shape.
- [ ] `packages/parity/test/commands.test.ts` still passes unchanged, and a new test covers the new bin's dispatch and exit codes.
- [ ] `docs/parity-gates.md` gains a short section saying the new CLI exists, is advisory, and that `parity:*` remains the gate of record.

## Definition of done

Routing any existing `parity <gate>` name to the new runner does not close this story; that is cutover.
