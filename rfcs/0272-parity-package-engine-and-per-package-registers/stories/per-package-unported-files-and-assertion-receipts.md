---
title: "unported-files and assertion-receipts modules live in the package they describe"
status: in-progress
updated: 2026-12-05
rfc: "0272-parity-package-engine-and-per-package-registers"
cluster: registers
packages: [parity]
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11174
claim: "2026-12-05T23:24:19Z"
assignee: "lib-root-marks-move-to-package-mark-files"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/unported-files/<package>.ts` (one module per `package`
value, plus `unscoped.ts`, concatenated by `index.ts`) and
`packages/parity/lib/test-compare/assertion-receipts/<package>.ts` are
already one module per package. CLAUDE.md cites the receipts path in
"Ruby Strings are JS string primitives".

## Acceptance criteria

- [ ] Each module is at `packages/<pkg>/parity/unported-files.ts` /
      `assertion-receipts.ts`; `unscoped.ts` and `baseline.json` are in the
      root `parity/` directory.
- [ ] `UNPORTED_FILES` is still assembled in one place, in the same order,
      and `@blazetrails/parity/unported-files` still exports the three
      `is*Unported` predicates.
- [ ] `pnpm parity:api` and `pnpm parity:test` report the same excluded
      files and tests; `test/unported-*.test.ts` pass.
- [ ] CLAUDE.md, `docs/parity-gates.md` and `packages/parity/README.md` name
      the new paths.

## Notes

Never move an entry between modules by adding or removing its `package`
field (`packages/parity/README.md`): that changes what the comparers exclude.
