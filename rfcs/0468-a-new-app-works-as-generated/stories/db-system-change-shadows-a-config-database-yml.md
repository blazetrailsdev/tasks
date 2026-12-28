---
title: "db:system:change leaves a config/database.yml shadowed by a new database.ts"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11991
claim: "2026-12-28T19:16:48Z"
assignee: "db-system-change-shadows-a-config-database-yml"
blocked-by: null
closed-reason: null
---

## Context

Rails' `edit_database_config` is `template(database.template, "config/database.yml")` (`vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/db/system/change/change_generator.rb:37-39`): it overwrites the one config file the app reads.

trails' `ChangeGenerator#editDatabaseConfig` (`packages/trailties/lib/generators/trails/db/system/change/change-generator.ts:83-90`) looks for `config/database.ts` / `.js` only, else writes a new `config/database.ts`. Since trails#11442 an application may have only a `config/database.yml`, and `paths["config/database"]` lists the `.ts` first (operator ruling, 2026-12-14). So `db:system:change` in such an app leaves the old `.yml` behind, silently shadowed by the new `.ts`.

The templates under `packages/trailties/lib/generators/trails/app/templates/config/databases/*.yml` are named `.yml` and render TypeScript.

## Acceptance criteria

- [ ] In an app whose only database config is `config/database.yml`, `db:system:change` leaves exactly one database config file, the one the app reads, naming the new adapter.
- [ ] An app with `config/database.ts` or `.js` is unchanged.
- [ ] A test in `change-generator.trails.test.ts` covers the `.yml`-only app.
