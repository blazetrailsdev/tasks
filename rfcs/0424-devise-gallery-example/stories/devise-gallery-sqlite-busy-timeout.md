---
title: "devise-gallery-sqlite-busy-timeout"
status: in-progress
updated: 2027-01-01
rfc: "0424-devise-gallery-example"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12183
claim: "2027-01-01T17:29:30Z"
assignee: "devise-gallery-page-titles"
blocked-by: null
closed-reason: null
---

## Context

`examples/devise-gallery/config/database.ts` sets no `timeout` for its sqlite3 databases. Rails' generated
`config/database.yml` has `timeout: 5000`
(`vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/app/templates/config/databases/sqlite3.yml.tt:10`), and
so do `examples/{chat,conduit,electron-writebook}/config/database.ts:4`.

Without it `packages/activerecord/lib/connection-adapters/sqlite3-adapter.ts:1126` sets no busy handler, so a second
writer fails at once. Seen in development while testing trails#12166: two browsers wrote at the same moment, and
`DELETE /passkey-users/passkeys/1` answered 500 with `ActiveRecord::StatementTimeout (SQLite3::BusyException:
database is locked)`, raised as the transaction began.

## Acceptance criteria

- [ ] The gallery's development, test and production databases have `timeout: 5000`, as Rails' template does.
- [ ] Two requests that write at the same moment both succeed in development, checked against a running server.
- [ ] Any other example app with a sqlite3 `config/database.ts` and no `timeout` gets it too.
