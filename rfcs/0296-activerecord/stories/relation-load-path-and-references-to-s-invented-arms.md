---
title: "activerecord: loadAsync, load, execQueries and reset carry arms Rails does not have"
status: closed
updated: 2026-12-28
rfc: "0296-activerecord"
cluster: null
packages: [activerecord]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-10-09T22:39:42Z"
assignee: "relation-load-path-and-references-to-s-invented-arms"
blocked-by: null
closed-reason: "PERMANENT: Operator ruling 2026-12-28. loadAsync stays synchronous and FutureResult stays thenable, so the in-flight load handle, the reset token and the promise in _futureResult are permanent. Recorded in packages/activerecord/CLAUDE.md, 'Relation is evaluated by an async query'. The arms left in the report are owned by relation-load-serialized-and-prerequisite-arms-have-no-rails-counterpart. Merged in trails#11996."
---

## Context

Residue of `activerecord-converge-invented-control-flow-arms-root-q-z-part-2-residue`, which converged
`relation.ts#isNone` / `#isAny` / `#isOne` / `#toSql` / `#preloadAssociations`. Four `relation.ts` rows are
left in `pnpm parity:api:arms:report --package=activerecord --direction=invented`. They are one design
question and cannot be converged one at a time (Rails lines are
`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb`):

- `relation.ts#loadAsync` — `+try +if +if +try` — `relation.rb:1166-1183`. Rails is
  `return load if !c.async_enabled?`, which blocks on the query. `loadAsync` is synchronous in trails, so
  the disabled arm starts `load()` without awaiting it, sets `_loaded`, and swallows the rejection behind a
  `_loadToken` check. The enabled arm stores a bare `Promise<Result>` in `_futureResult` when
  `exec_main_query(async: false)` runs inside a joinable transaction (Rails gets an Array there and takes
  the `result.is_a?(Array)` arm), and attaches a `catch` so an unobserved rejection is not unhandled.
- `relation.ts#load` — `+if +try +if +if` — `relation.rb:1207-1214`. `_loadResult` is the in-flight
  `load()` promise (trails#8668 made two concurrent loads share one query, and made readers wait for the
  disabled `loadAsync` arm), cleared in a `finally`; `_loadToken` keeps a load that was awaiting when
  `reset` ran from writing its rows.
- `relation.ts#execQueries` — `+if +if +if` — `relation.rb:1431-1453`. Two `_loadToken` re-checks after
  its awaits, and `future instanceof FutureResult ? future.result() : future` for the bare promise above.
- `relation.ts#reset` — `+if` — `relation.rb:1222-1232` is `@future_result&.cancel`; the port tests
  `instanceof FutureResult` for the same bare promise.

The shape that removes all four: `loadAsync` becomes `async`, so its disabled arm is `return this.load()`
and a caller awaits it as Rails' caller blocks on it; `_futureResult` then only ever holds a
`FutureResult` / `Complete`. That changes `loadAsync`'s return type at about 40 call sites
(`relation/load-async.test.ts`, `relation-load-async.trails.test.ts`, `null-relation.test.ts`), and it
drops the in-flight dedupe and the reset token trails#8668's review called intended. Whether an awaited
`exec_queries` may be interleaved with `reset` or a second `load` (it cannot in Ruby) is the ruling this
story needs from the repo owner before code: converge onto Rails' body, or ratify the token and the
in-flight handle in `packages/activerecord/CLAUDE.md` § "`Relation` is evaluated by an async query" and
receipt them `@inventedArm … — PERMANENT`.

What reading the load path for trails#8714 found: the in-flight handle is not only there for the
disabled `loadAsync` arm. `load` on a scheduled relation takes `@future_result` and clears it before its
first await, so a second concurrent `load` (`Promise.all([rel.length(), rel.map(...)])`) sees
`loaded?` true and `scheduled?` false and returns before the records are set. Ruby cannot interleave two
`load` calls; JS can. So removing `_loadResult` outright breaks concurrent readers, and that arm is a
candidate for ratification rather than removal. The bare `Promise<Result>` also needs a rejection
handler while nobody awaits it, or a failed query is an unhandled rejection.

`relation.ts#referencesEagerLoadedTables`, the fifth row the parent listed, is converged in trails#8714
(`references_values.map(&:to_s)` through ruby-compat's `toS`).

## Acceptance criteria

- [ ] The repo owner's ruling on the load path is recorded here before any code.
- [ ] `loadAsync`, `load`, `execQueries` and `reset` either take Rails' control flow, or carry
      `@inventedArm … — PERMANENT` receipts against a ratified CLAUDE.md section.
- [ ] The invented-direction report shows 0 `relation.ts` rows for these four methods.
