---
title: "ts-api-cache-ambient-entry-module-misses-every-dependent"
status: in-progress
updated: 2026-12-24
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 1
pr: trails#11780
claim: "2026-12-24T01:19:22Z"
assignee: "ts-api-cache-ambient-entry-module-misses-every-dependent"
blocked-by: null
closed-reason: null
---

## Context

`parity-perf-measure-after-11726` asked for a `main` push that changes only `packages/tzinfo/lib` or `packages/redis/lib` with `ts-api` under 30s. The first one after trails#11726 missed it: run 51235301147 (trails#11731, tzinfo) served 43 of 101 packages and took 117.9s.

There are two causes. The added declaration files are handled by `ts-api-cache-added-declaration-file-misses-every-dependent`. Replaying the same tzinfo change with that fix still served only 50 of 104 (150s on 4 cores).

The second cause is `programAmbience` (`packages/parity/lib/api-compare/consulted-declarations.ts`). It hashes the whole text of every file `isAmbient` accepts, and `isAmbient` accepts a module that holds any `declare module` block. `packages/tzinfo/dist/tzinfo.d.ts` holds one, `declare module "@blazetrails/ruby-compat/object" { interface TopLevelConstants { TZInfo?: typeof TZInfo } }`, and `packages/redis/dist/index.d.ts` holds the same for `Redis`. 178 declaration files hold a `declare module` or `declare global` block. So a new export from such a file re-extracts about 50 packages, of which 4 consulted `tzinfo.d.ts`.

Keying only the block is not enough. The block names `typeof TZInfo`, a const in the same file, and the checker can read its type without a `program.getSourceFile` call, so `recordConsulted` does not see the read. The key has to cover the declarations the block reaches in its own file, or the extraction has to record that it read them.

## Acceptance criteria

- [ ] Adding an export to `packages/redis/lib/index.ts` that no `declare module` block reaches serves the dependents that did not consult the file.
- [ ] A change to a declaration a block reaches in its own file extracts again every package whose extraction reads it, shown by a test that compares with a fresh extraction.
- [ ] Replaying trails#11731's `packages/tzinfo/lib` change is measured before and after: packages served, and time on 4 cores.
