---
title: "A database URL can name a hyphenated SQLite adapter (node-sqlite:)"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: configuration-and-errors
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

A database URL cannot name trails' hyphenated SQLite adapters. `ConnectionUrlResolver#resolvedAdapter` (`packages/activerecord/lib/database-configurations/connection-url-resolver.ts:72-78`) turns `-` into `_`, as Rails does (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/database_configurations/connection_url_resolver.rb:82-88`). trails registers `node-sqlite`, `bun-sqlite`, `expo-sqlite`, `libsql-remote` and `libsql-replica` with hyphens (`packages/activerecord/lib/connection-adapters.ts:99` onwards), so the translated name matches nothing.

Seen while writing chat's Redis check (trails#12017): `PRIMARY_DATABASE_URL=node-sqlite:storage/x.sqlite3` raises `ActiveRecord::AdapterNotFound: Database configuration specifies nonexistent 'node_sqlite' adapter`. Spelling the scheme `node_sqlite` raises `URI::InvalidURIError`, since `_` is not legal in a scheme. The check works around it with `sqlite3:<path>?adapter=node-sqlite` (`examples/chat/test/redis/web-and-worker.trails.test.ts`).

Rails' own seam for this is `ActiveRecord.protocol_adapters` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record.rb:529-536`), which `resolved_adapter` reads after the `tr`. It holds only `sqlite`, `mysql` and `postgres`.

## Acceptance criteria

- [ ] `resolvedAdapter` keeps Rails' body: the `tr`, then the `protocol_adapters` lookup, with no added branch
- [ ] A URL whose scheme is a registered hyphenated adapter (`node-sqlite:`, `bun-sqlite:`, `expo-sqlite:`, `libsql-remote:`, `libsql-replica:`) resolves to that adapter through `protocolAdapters()`
- [ ] The three Rails entries of `protocol_adapters` are unchanged
- [ ] `databaseFromPath` gives these SQLite adapters the absolute path that it gives `sqlite3`, or the story records why not
- [ ] A trails-only test fails before the change, and chat's Redis check drops its `?adapter=` workaround

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`node-sqlite:storage/x.sqlite3` still resolves to the adapter `node_sqlite`, which does not exist.
