---
title: "The bump ledger lives under vendor/<source>/"
status: in-progress
updated: 2026-12-04
rfc: "0272-parity-package-engine-and-per-package-registers"
cluster: registers
packages: [parity]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11083
claim: "2026-12-04T04:16:26Z"
assignee: "bump-ledger-moves-beside-its-vendored-source"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/bump-ledger/<source>.json` and `<source>.tests.json`
(RFC 0191) are keyed by vendored source, not by trails package, so they do
not fit `packages/<pkg>/parity/`. CLAUDE.md step 9 and
`vendor/README.md` § "Upgrading a source" cite the path.

## Acceptance criteria

- [ ] The ledger files and `reports/` are beside the source they describe
      under `vendor/`, at a path `vendor/fetch.ts` does not overwrite.
- [ ] `body-pins.ts --pin` still deletes the ledger row, and the bump dry run
      (`packages/parity/lib/bump-dry-run/`) reads the new path.
- [ ] CLAUDE.md and `vendor/README.md` name the new path.
