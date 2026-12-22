---
title: "ts-api-cache-ignores-unconsulted-declaration-changes"
status: in-progress
updated: 2026-12-22
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11726
claim: "2026-12-22T19:09:32Z"
assignee: "class-paths-cold-run-reuses-constant-walk"
blocked-by: null
closed-reason: null
---

## Context

`parity-perf-measure-after-11675` measured the `ts-api` CI task after trails#11675. It meets the 30s target when the changed package's declarations are read by few others: 14.9s on `main` push run 51061724823 (trailties, 92 packages `(shared)`), 24.3s on PR run 50999568133 (dalli, 90 `(shared)`).

It misses when the changed package sits under `activesupport`:

- run 50987199681 (`packages/redis/lib`): 99.5s, 51 `(shared)`, 45 re-extracted, `arel` and `activerecord` included;
- run 51085780745 (`packages/tzinfo/lib/timezone.ts`): 151.8s, 49 `(shared)`.

The re-extracted packages did not change. `packages/parity/lib/api-compare/extract-ts-api.ts` serves an entry only while `readSetMatches` holds (`packages/parity/lib/shared-cache.ts`), and the read-set is every file of `program.getSourceFiles()`. `packages/activesupport/lib/cache/redis-cache-store.ts:3-4` imports `@blazetrails/redis`, so `redis/dist/*.d.ts` is in the program of every package that loads activesupport, whether or not its extracted surface depends on it. Changing one return type in `redis/lib/commands/hashes.ts` re-extracts them all.

The same happens for `ruby-compat`, which nearly every package reads: PR run 51093743529 (trails#11691, dotenv plus five `packages/ruby-compat/lib` files) served 2 packages from the cache and took 183.0s.

## Acceptance criteria

- [ ] For the redis and tzinfo changes above, it is measured how many of the re-extracted packages produce a different `package` body.
- [ ] A package whose extraction does not consult a changed declaration is served from the shared cache, without weakening the guard that `readSetMatches` gives: a cached run and an `API_COMPARE_FORCE=1` run still produce the same `ts-api.json` after an edit to a sibling's consulted declaration, shown by a test.
- [ ] `ts-api` runs under 30s on a `main` push that changes only `packages/redis/lib` or `packages/tzinfo/lib`, cited with its run id.
