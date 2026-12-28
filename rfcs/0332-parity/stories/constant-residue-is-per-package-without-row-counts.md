---
title: "constant-residue-is-per-package-without-row-counts"
status: in-progress
updated: 2026-12-28
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11984
claim: "2026-12-28T16:10:53Z"
assignee: "constant-residue-is-per-package-without-row-counts"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/api-compare/constant-residue.json` is one generated file with 120 package keys, each a `ConstantResidue` (`packages/parity/lib/api-compare/class-paths.ts:1515`): `rows`, `excluded`, `unwalked`, `residue`, optional `kept`.

- `rows` is read by nothing but the staleness comparison of the whole file. Two PRs that each add a class to one package both write N+1; git merges that cleanly, the true value is N+2, and the class-path gate goes red on main.
- `residue` (1,700 paths) and `unwalked` (223 keys) repeat rows the committed constant tables already hold: each one matches a `defineConstants` row on file, name and path.
- `excluded` is a ratchet that only shrinks against the merge base, and `kept` seats a receipted class whose Ruby counterpart a bump removed. Neither can be read from a table.
- The other per-package registers live in `packages/<pkg>/parity/`; this record is the odd one out. `kredis` is under `examples/chat/packages/kredis`.
- `baseRecord()` (`class-paths.ts:1581`) reads the record at the fork point, which for older branches has only the central file.

## Acceptance criteria

- `rows`, `residue` and `unwalked` are gone, and so is the central file. `excluded` and `kept` are unchanged, in `constant-residue.json` in each package's `parity/` directory; a package with neither has no file.
- A full run and `--check` take every path from the `rails-api.json` pairing: a path hand-edited in a table reds `--check`.
- `--walk` reads each path from the committed tables, and derives one only for a class no table holds.
- No `constants*.generated.ts` changes.
- The base record is the shard at the fork point, else that package's key in the central file there, else empty; tests cover the three arms.
- `--check` reports a leftover shard as stale, and an unreceipted walked export with no Ruby counterpart still reds it.
- The pre-commit hook regenerates and stages the tables and the shard of the package whose class the commit adds.
