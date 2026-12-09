---
title: "Port SolidErrors::Record, the errors schema and its test support"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-core
packages: ["solid-errors"]
deps: ["solid-errors-module-configuration"]
deps-rfc: []
est-loc: 220
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §4 and §5.

- `vendor/solid_errors/v0.9.1/app/models/solid_errors/record.rb:1-11` —
  `Record < ActiveRecord::Base`, `self.abstract_class = true`,
  `connects_to(**SolidErrors.connects_to) if SolidErrors.connects_to`, and
  `ActiveSupport.run_load_hooks :solid_errors_record, SolidErrors::Record`
  after the class.
- `vendor/solid_errors/v0.9.1/lib/generators/solid_errors/install/templates/db/errors_schema.rb:3-27`
  — `solid_errors` (`exception_class`, `message`, `severity` as non-null
  `text`; `source` text; `resolved_at` datetime; `fingerprint` string limit 64
  non-null; timestamps; a unique index on `fingerprint`; an index on
  `resolved_at`) and `solid_errors_occurrences` (`error_id` integer non-null,
  `backtrace` text, `context` json, timestamps, an index on `error_id`), plus
  `add_foreign_key "solid_errors_occurrences", "solid_errors", column:
"error_id"`.
- `vendor/solid_errors/v0.9.1/test/dummy/db/schema.rb` is the same schema as
  the dummy app loads it.

`packages/solid-cable/lib/record.ts` and
`packages/solid-cable/test/support/cable-schema.ts` are the shapes to follow.

## Acceptance criteria

- [ ] `Record` extends ActiveRecord's `Base` with `abstractClass = true`, is
      seated as `SolidErrors.Record`, and runs the `solid_errors_record` load
      hook after the class is defined.
- [ ] `connects_to` does not run in the class body: it is async. The story
      records where it will run (`solid-errors-engine-dummy-app-and-subscriber-tests`
      adds the initializer) and leaves no call here. The receipt is the one
      `packages/solid-cable/lib/engine.ts` carries.
- [ ] `test/support/errors-schema.ts` exports a loader that defines both
      tables, the three indexes and the foreign key through
      `Schema.get(7.1).define({ version: 1 }, …)`, column for column as the
      template has them.
- [ ] A `.trails.test.ts` loads the schema on SQLite and asserts both tables
      exist, `fingerprint`'s unique index rejects a duplicate, and the
      foreign key rejects an occurrence with no error.
- [ ] The `json` column is created on all three CI adapters. On MariaDB the
      column reports as text; that is the case `occurrence.rb:5-6` handles and
      `solid-errors-occurrence-model` tests.
- [ ] The package's vitest setup loads this schema for the adapter lanes CI
      runs solid-cable on, and the PR body lists them.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/record.trails.test.ts
```
