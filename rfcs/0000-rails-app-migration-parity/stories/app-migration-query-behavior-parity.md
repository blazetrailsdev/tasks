---
title: "Behavioral query parity: app scopes and relations diffed as SQL"
status: draft
updated: 2026-12-18
rfc: "0000-rails-app-migration-parity"
cluster: app-readiness
packages: [parity, app-parity]
deps: [app-migration-models-level]
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/pipeline/query/` dumps `toSql()` for trails fixtures
(`node/dump.ts`) and Rails fixtures (`ruby/dump.rb`) and diffs them with known
gaps (`diff.ts`). It runs on the canonical test schema only.

## Acceptance criteria

- [ ] Each literal `scope` body and each relation chain in an app model is
      emitted as a query fixture on both sides against the app's own schema.
- [ ] The SQL diff marks each scope pass / fail / known gap, and failures
      appear as items in the models level drilldown.
- [ ] Scopes with arguments run with fixture values declared in config; a scope
      with none declared is reported as not exercised.
- [ ] Both sides run against the app's schema loaded into a temporary SQLite
      file, as `ruby/ar_dump.rb` already does for `schema.sql` fixtures; the
      Rails app is never booted. The Ruby side needs the `pipeline/schema/ruby`
      Gemfile bundle; when it is missing the report says so instead of failing.
