---
title: "Body pins are one file per trails package, in packages/<pkg>/parity/"
status: in-progress
updated: 2026-12-04
rfc: "0272-parity-package-engine-and-per-package-registers"
cluster: registers
packages: [parity]
deps: []
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11091
claim: "2026-12-04T14:17:09Z"
assignee: "delete-pre-move-register-fallbacks"
blocked-by: null
closed-reason: null
---

## Context

`MANIFEST_PATH` is `path.join(SCRIPT_DIR, "body-pins")`
(`packages/parity/lib/api-compare/body-pins.ts:72`), holding 36 JSON files
keyed by Ruby namespace (`actiondispatch.json`, `abstractcontroller.json`),
not by trails package. `pnpm parity:api:pins` reads them and
`body-pins.ts --pin <ruby-file>` rewrites one.

## Acceptance criteria

- [ ] Each pin file is at `packages/<pkg>/parity/body-pins.json` for the
      trails package that ports the namespace; where one package ports
      several namespaces the file holds them all, keyed as today.
- [ ] The namespace-to-package mapping is one table, read by `body-pins.ts`,
      not re-derived per call site.
- [ ] `pnpm parity:api:pins` is green with the same pin count, and `--pin`
      writes to the new file.
- [ ] The bump-ledger gates that cross-check pins
      (`test/api-compare/bump-ledger-gates.test.ts`) pass unchanged.

## Notes

Never re-pin a body while moving it (CLAUDE.md, "Before you open the PR",
step 9): the hashes move byte for byte.
