---
title: "activerecord: the four relation-layer with_connection receipts are not toSql's, and need their own owner"
status: blocked
updated: 2026-12-28
rfc: "0296-activerecord"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: "2026-10-09T01:00:23Z"
assignee: "relation-layer-with-connection-receipts-are-not-the-tosql-sites"
blocked-by: "Owner decision: does loadAsync become async, and does FutureResult stay thenable? Two sites are left on withConnectionSync (trails 296bd62ad9, packages/activerecord/lib/relation.ts). execMainQuery (:849, :861): with async: true it hands loadAsync a FutureResult, which is PromiseLike, so an awaited withConnection would adopt it and reset would have nothing to cancel. loadAsync (:524): it returns the relation synchronously and callers read isScheduled at once. applyJoinDependency and arel have converged."
closed-reason: null
---

## Context

This story owned the omitted `with_connection` at four relation-layer sites. Two
have converged: `applyJoinDependency` calls `withConnection`
(`packages/activerecord/lib/relation/finder-methods.ts:531`), and Rails 8.1's `arel` no longer calls
`with_connection` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation/query_methods.rb:1623-1625`).
Two still take the synchronous lease `ConnectionPool#withConnectionSync`. Checked against trails `296bd62ad9` on 2026-12-28.

- `execMainQuery` (`packages/activerecord/lib/relation.ts:836`, leases at `:849` and `:861`), the one
  receipt that still cites this story. Rails calls `model.with_connection` in both
  arms (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:1455-1484`).
- `loadAsync` (`packages/activerecord/lib/relation.ts:523`, lease at `:524`). Rails is
  `with_connection do |c|` (`relation.rb:1166-1183`).

`packages/activerecord/CLAUDE.md` § "`Relation` is evaluated by an async query"
does not ratify either site: it covers the sync builders and `toSql` only.
`load-async-null-executor-arm-floats-its-load-under-the-adapter-lock` and
`relation-load-path-and-references-to-s-invented-arms` ask for the ruling on
whether `loadAsync` becomes `async`, which decides both sites here.

## Acceptance criteria

- `execMainQuery` and `loadAsync` call `withConnection` as Rails does, or carry a
  receipt that names a ratified section.
- Where a site cannot converge because the body is synchronous, the blocker names
  the synchronous reader that forces it, with its `file:line`.
- `pnpm parity:api:calls` and `pnpm parity:api:calls:args` are green.
