---
title: "Load trailties test-help before the orm file, as devise's test_helper.rb does"
status: done
updated: 2026-12-14
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11424
claim: "2026-12-14T11:26:01Z"
assignee: "devise-assert-template-ports-rails-controller-testing"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/test/test_helper.rb:9-11` requires the app environment, then `rails/test_help`, then `orm/active_record`. `packages/devise/test/test-helper.ts` imports `./orm/active-record.js` before `@blazetrails/trailties/test-help`.

In the Rails order, `maintain_test_schema!` (`vendor/rails/v8.1.4.1/railties/lib/rails/testing/maintain_test_schema.rb:5`) runs `load_schema_if_pending!` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/migration.rb:709`), which loads `test/rails_app/db/schema.rb` before checking for pending migrations. In trails#11377 the Rails order ended the process with exit 1 from the pending-migration check, even though `packages/devise/test/trails-app/db/schema.ts` exists. The cause was not found. The port is `packages/activerecord/lib/migration.ts:1211-1225`.

## Acceptance criteria

- The reason `loadSchemaIfPendingBang` leaves a migration pending against a freshly purged test database in devise's setup is found and fixed where it lives.
- `packages/devise/test/test-helper.ts` imports environment, test-help, then the orm file, in Rails' order.
- `pnpm vitest run packages/devise/test` passes.
