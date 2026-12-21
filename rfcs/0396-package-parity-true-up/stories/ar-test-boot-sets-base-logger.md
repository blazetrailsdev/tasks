---
title: "AR test boot sets Base.logger as connection.rb does"
status: in-progress
updated: 2026-12-21
rfc: "0396-package-parity-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11665
claim: "2026-12-21T13:10:44Z"
assignee: "ar-test-boot-sets-base-logger"
blocked-by: null
closed-reason: null
---

## Context

Rails' test boot sets the model logger in `ARTest.connect` (`vendor/rails/v8.1.4.1/activerecord/test/support/connection.rb:25-29`): `ActiveRecord::Base.logger = ActiveSupport::Logger.new("debug.log", 1, 100.megabytes)`, or `nil` under `BUILDKITE`. trails' `packages/activerecord/test/support/connection.ts` never sets `Base.logger`, so it is nil in every AR test. So trails#11644's warning tests (`adapters/abstract-mysql-adapter/warnings.test.ts`, `adapters/postgresql/postgresql-adapter.test.ts` "logs warnings when behavior log", `adapters/mysql2/mysql2-adapter.trails.test.ts`) have to install `new Logger(null)` themselves before `assertCalledWith(Base.logger, "warn", ...)`, where Rails' `warnings_test.rb:33` stubs the logger the boot already set.

## Acceptance criteria

- [ ] `support/connection.ts` sets `Base.logger` as `connection.rb:25-29` does: a debug-log `Logger`, or nil under the CI env flag that stands in for `BUILDKITE`.
- [ ] The three warning tests drop their local `Base.logger = new Logger(null)` and stub the boot's logger, as Rails does.
