---
title: "activerecord: connection-handlers-multi-pool-config.test.ts establishes :primary through Base.configurations, as Rails does"
status: draft
updated: 2026-12-29
rfc: "0296-activerecord"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 70
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/activerecord/test/cases/connection-adapters/connection-handlers-multi-pool-config.test.ts:9-13` builds each pool from a `HashConfig` over the suite's own configuration (`primaryConfig()`), and its tests pass that object with `ownerName: "primary"`.

Rails sets `ENV["RAILS_ENV"] = "default_env"`, assigns `ActiveRecord::Base.configurations` a `default_env` / `primary` hash naming `test/db/primary.sqlite3`, and calls `@handler.establish_connection(:primary)` and `@handler.establish_connection(:primary, shard: :pool_config_two)`, restoring both in `ensure` (`vendor/rails/v8.1.4.1/activerecord/test/cases/connection_adapters/connection_handlers_multi_pool_config_test.rb:22-49`, and the same shape in the other two tests, `:51-113`). The port therefore never exercises resolving `:primary` through the configurations with a shard.

trails#11993 removed the `ambientPoolConfiguration()` helper from this file but kept its shape. `connection-handler.test.ts` ("establish connection using 3 levels config") already has the Rails form to copy: `setEnv("TRAILS_ENV", "default_env")`, `Base.configurations(config)`, `handler.establishConnection(":primary")`, restore in `finally`.

## Acceptance criteria

- [ ] All three tests set the env and `Base.configurations` as Rails does, establish with `":primary"` and `{ shard: "pool_config_two" }`, and restore both in `finally`.
- [ ] `primaryConfig()` is deleted.
- [ ] Test names and assertions are unchanged, and the in-memory skip stays (`connection_handlers_multi_pool_config_test.rb:21`).
- [ ] The file passes on SQLite, PostgreSQL and MariaDB.
