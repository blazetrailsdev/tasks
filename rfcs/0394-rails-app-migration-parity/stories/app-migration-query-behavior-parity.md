---
title: "Behavioral query parity: app scopes and relations diffed as SQL"
status: draft
updated: 2026-12-18
rfc: "0394-rails-app-migration-parity"
cluster: app-readiness
packages: [parity, app-parity]
deps: [app-migration-models-level, app-migration-schema-level]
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
- [ ] Scopes with arguments run with values from `query.scopeArgs` in
      `parity.config.ts`; a scope
      with none declared is reported as not exercised.
- [ ] **Executes app code, so it is opt-in.** `ruby/ar_dump.rb` `eval`s a
      fixture's `models.rb`; this level must likewise load the app's model
      classes and concerns. It runs only when `query.execute` is `true` in `parity.config.ts` or
      `--execute` is passed (off by default,
      and never in the static levels), and the report header says app code was
      run. This is the one exception to the RFC's static-only non-goal.
- [ ] A model that fails to load (missing gem macro, constant, initializer
      side effect) is reported as `not loaded` with the error, and its scopes as
      not exercised; the run continues.
- [ ] The database is a temporary SQLite file built from the schema level's
      parsed tables. A schema that cannot load into SQLite (PG/MySQL-only
      types, extensions) skips with that reason unless `parity.config.ts`
      sets a throwaway `query.databaseUrl` for both sides.
- [ ] The trails side imports the port's models at their `rubyFileToTs` paths
      and connects them to the same database before calling `toSql()`, as
      `node/dump.ts` does for fixtures.
- [ ] The Ruby side needs the `pipeline/schema/ruby` Gemfile bundle; when it is
      missing the report says so instead of failing.
