---
title: "Generated sqlite3 database config omits Rails' timeout: 5000"
status: closed
updated: 2026-12-01
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "DUPLICATE: same template gap as generated-database-config-default-timeout (RFC 0142), which also covers the mysql and postgresql default: keys"
---

## Context

Rails' generated SQLite database config sets `timeout: 5000` in `default`
(`vendor/rails/v8.0.5.2/railties/lib/rails/generators/rails/app/templates/config/databases/sqlite3.yml.tt:10`).
trails' template (`packages/trailties/lib/generators/trails/app/templates/config/databases/sqlite3.yml.tt.js`
and `sqlite3.yml.tt`) emits `pool` but no `timeout`. In the scheduled
Generated App Tests run of 2026-11-30 (actions run 46488815693), the
smoke app's Solid Queue dispatcher shut down with
`SQLite3::BusyException: database is locked` on
`storage/production_queue.sqlite3`. The config printed in that error has
no `timeout` key, so the busy handler waits zero ms.

## Acceptance criteria

- Both sqlite3 templates emit `timeout: 5000` in the default block, as Rails does.
- The app generator test that asserts the sqlite database config checks the timeout.
- The Generated App Tests smoke no longer logs `database is locked`.
