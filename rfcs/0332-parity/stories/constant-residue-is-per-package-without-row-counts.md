---
title: "constant-residue-is-per-package-without-row-counts"
status: draft
updated: 2026-12-28
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/api-compare/constant-residue.json` is one generated file with 120 package keys, each a `ConstantResidue` (`packages/parity/lib/api-compare/class-paths.ts:1515`): `rows`, `excluded`, `unwalked`, `residue`, optional `kept`.

- `rows` is written by `constantResidue()` (`class-paths.ts:1548`) and read by nothing but the staleness comparison of the whole file. Two PRs that each add a class to one package both write N+1; git merges that cleanly, the true value is N+2, and the class-path gate goes red on main.
- `excluded`, `unwalked`, `residue` and `kept` stay committed: `walkedClassPaths` rebuilds the constant tables from them in the pre-commit `--walk` run, and `excluded` only shrinks against the merge base.
- The other per-package registers live in `packages/<pkg>/parity/`; this record is the odd one out. `kredis` is under `examples/chat/packages/kredis`.
- `baseRecord()` (`class-paths.ts:1581`) reads the record at the fork point, which for older branches has only the central file.

## Acceptance criteria

- No `rows` field, and no central `constant-residue.json`; each package's record is `constant-residue.json` in its `parity/` directory, unkeyed.
- The shards hold exactly the old `excluded` / `unwalked` / `residue` / `kept` data.
- No `constants*.generated.ts` changes.
- The base record is the shard at the fork point, else that package's key in the central file there, else empty; tests cover the three arms.
- A package with no entries loses its shard, and `--check` reports a leftover one as stale.
- An unreceipted walked export with no Ruby counterpart still reds `pnpm parity:class-paths --check`.
- The pre-commit hook stages the shard of the package whose class the commit adds.
