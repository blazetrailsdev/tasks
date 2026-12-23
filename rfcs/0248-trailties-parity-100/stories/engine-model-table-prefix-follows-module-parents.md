---
title: "engine-model-table-prefix-follows-module-parents"
status: in-progress
updated: 2026-12-23
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11738
claim: "2026-12-23T00:25:01Z"
assignee: "app-package-entries-include-asset-pipeline-entry"
blocked-by: null
closed-reason: null
---

## Context

trails#11679 added `tableNamePrefixes` to the type virtualizer
(`packages/activerecord-cli/lib/type-virtualization/virtualize.ts`, after `walk()`), filled by
`packages/trailties/lib/commands/build.ts` `typecheck` as `${engineName}_` per isolated engine.
Three divergences from Rails:

- Rails takes the prefix from the nearest module parent that responds to `table_name_prefix`
  (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/model_schema.rb:305-307`). The
  virtualizer looks it up by the model's whole directory, so `app/models/bukkits/admin/thing.ts`
  gets none, where Rails gives `bukkits_things`. The regex also takes the leftmost `/models/` of
  an absolute path.
- Rails applies the prefix only where the default table name is computed for a base class. A
  subclass uses `base_class.table_name` (`model_schema.rb:627-639`). The virtualizer writes
  `info.tableName` on every class in the file, STI subclasses included, so `missingTables`
  reports `bukkits_specials` for `class Special extends ProductLine`.
- `isolate_namespace` defines `table_name_prefix` only `unless mod.respond_to?(:table_name_prefix)`,
  and once ActiveRecord loads it prepends `ActiveRecord::Base.table_name_prefix`
  (`vendor/rails/v8.1.4.1/railties/lib/rails/engine.rb:395-401`). `build.ts` hardcodes
  `${engineName}_` and ignores both arms.

## Acceptance criteria

- The prefix comes from the module's `tableNamePrefix`, so an own prefix and the global
  ActiveRecord prefix are honoured.
- The virtualizer walks module parents and applies the prefix only to the default table name of
  a base class. Tests cover a nested namespace, an STI subclass and an explicit `tableName`.
