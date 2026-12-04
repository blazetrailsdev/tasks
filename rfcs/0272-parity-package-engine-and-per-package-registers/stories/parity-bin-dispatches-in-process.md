---
title: "The parity bin dispatches to exported commands instead of a shell table"
status: in-progress
updated: 2026-12-04
rfc: "0272-parity-package-engine-and-per-package-registers"
cluster: package
packages: [parity]
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11111
claim: "2026-12-04T19:16:27Z"
assignee: "parity-bin-dispatches-in-process"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/bin/parity.js` holds a `COMMANDS` table copied from the old
root `package.json` script bodies: each value is a shell string
(`pnpm tsx $LIB/api-compare/lint-call-mismatches.ts`), run with
`spawnSync(…, { shell: true })`. It keeps every gate behaving as before, but
it is a second copy of the command list, it forks a shell and a `pnpm` per
gate, and chained entries (`a && b`) cannot be inspected.

## Acceptance criteria

- [ ] Each gate entry point exports a `main(argv)`; the bin maps a name to a
      module and calls it. No command is a shell string.
- [ ] Chained gates are an ordered list of names.
- [ ] `parity --help` lists every gate with a one-line description taken
      from the module.
- [ ] Every root `parity:*` script still exits with the same code on the
      same input; `pnpm parity:changed` is green.
