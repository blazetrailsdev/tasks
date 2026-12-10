---
title: "The Rails suite aborts at boot without HUB_TEST_DATABASE_URL instead of skipping hub tests"
status: draft
updated: 2026-12-10
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`rails/test/test_helper.rb` `require_hub!` says hub tests skip, loudly, without
`HUB_TEST_DATABASE_URL`, "as the TypeScript suite's do". The Rails suite never gets
that far: with the variable unset, `bin/rails test` aborts at boot. The hub's test
config has an empty `url` (`rails/config/database.yml:47`), so
`maintain_test_schema` connects to the default Postgres socket and raises
`PG::ConnectionBad`. Found while checking trailmap#265 without a hub. The
TypeScript suite runs and skips its hub tests.

## Acceptance criteria

- `bin/rails test` with `HUB_TEST_DATABASE_URL` unset runs, and every hub test skips
  through `require_hub!`, as the TypeScript suite does.
- The skip names the variable, and CI (which sets it) is unchanged.
