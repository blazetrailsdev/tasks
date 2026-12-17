---
title: "mysql-template-schema-is-created-without-utf8mb4-encoding"
status: draft
updated: 2026-12-17
rfc: "0296-activerecord"
cluster: null
packages: []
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

On MySQL 8, `packages/activerecord/test/cases/defaults.test.ts:250`
("schema dump includes default expression with single quotes reflected
correctly") fails on trails `main` at 543fd7d49a. The dump holds
`(concat(`char2`,_utf8mb3'-'))` where the test, like
`vendor/rails/v8.1.4.1/activerecord/test/cases/defaults_test.rb:179-182`,
accepts only `_utf8mb4` or no introducer.

MySQL 8 writes the creating session's charset into a stored default
expression. Rails creates the schema on the `arunit` connection, which has
`encoding: utf8mb4` and `collation: utf8mb4_unicode_ci`
(`vendor/rails/v8.1.4.1/activerecord/test/config.example.yml:5-6`).
`arunitConfiguration("mysql2")` (`packages/activerecord/test/support/config.ts:177-185`)
passes both, but the template schema is built by `mysqlAdapter.provision` in
`packages/activerecord/test/support/template-global-setup.ts`, whose
`pooledTemplateAdapter({ adapter: "mysql2", ...driverConfig(slotSettings), connectionLimit: 1, flags: ["FOUND_ROWS"] })`
passes neither. `configureConnection` then sends no `SET NAMES`, and the client
falls back to `utf8` (`packages/mysql2/lib/client.ts:643`), which is utf8mb3.
The cause is read from the code; the fix below has not been run.

CI does not show this: the MariaDB lanes pass and the "Active Record MySQL
Tests" lane (`mysql:8`) is disabled in `scripts/ci/plan.mjs`. It does show on
the repo's local compose stack, whose `mysql` service is `mysql:8`.

## Acceptance criteria

- The template schema is created on a connection with the `encoding` and
  `collation` Rails' `mysql2:` `arunit` entry gives.
- `defaults.test.ts` passes on `mysql:8` and on `mariadb:11`, with its regex
  unchanged.
