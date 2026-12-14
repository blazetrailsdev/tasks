---
title: "playground-runtime-dump-schema-through-database-tasks"
status: draft
updated: 2026-11-30
rfc: "0189-activerecord-surfaced-deviations"
cluster: null
packages: ["browser-runtime"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The playground runtime migrates at boot (`packages/browser-runtime/lib/main.ts`, after `pool.migrationContext.migrate()`). Rails' `db:migrate` then dumps the schema through `DatabaseTasks.dumpSchema` (`vendor/rails/v8.0.5.2/activerecord/lib/active_record/railties/databases.rake`, `db:_dump`; trails `packages/activerecord/lib/tasks/database-tasks.ts:521`). Calling `DatabaseTasks.dumpSchema(Base.connectionDbConfig())` there fails boot with `NotImplementedError: registerGenerationalLoader() function is unimplemented on this machine`. That error is raised by `_installResolveHook` (`packages/zeitwerk/lib/core-ext/kernel.ts:23`), which only `Loader#unload` calls (`packages/zeitwerk/lib/loader.ts:226`). So writing `db/schema.ts` into the virtual filesystem appears to unload the app's loader, and the browser's process adapter registers no generational loader. trails#10952 worked around it by dumping into a `StringIO` (`SchemaDumper.dump`) and posting the text to the host.

## Acceptance criteria

- Find what unloads the loader when `db/schema.ts` is written in the browser runtime (file watcher, reloader, or the dump itself), and fix the cause.
- The runtime calls `DatabaseTasks.dumpSchema(dbConfig)` after migrating, as `db:migrate` does, and posts the written `/db/schema.ts` to the host. The `StringIO` workaround is removed.
- `pnpm --filter @blazetrails/website run playground:smoke` passes in dev and against the built bundle.
