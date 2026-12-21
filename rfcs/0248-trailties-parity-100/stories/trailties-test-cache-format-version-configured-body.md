---
title: "trailties: restore add_to_config in cache_format_version configured test"
status: in-progress
updated: 2026-12-21
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: trails#11653
claim: "2026-12-21T03:50:53Z"
assignee: "debug-exceptions-autoload-before-sync-build-stack"
blocked-by: null
closed-reason: null
---

## Context

`packages/trailties/test/application/configuration.test.ts` ports
`vendor/rails/v8.1.4.1/railties/test/application/configuration_test.rb:4695`
"ActiveSupport::Cache.format_version can be configured via config.active_support.cache_format_version"
without its `add_to_config "config.active_support.cache_format_version = 7.0"` line. With only
`remove_from_config` the test duplicates "format_version is 7.0 by default for upgraded apps" and never
exercises the setting.

## Acceptance criteria

- [ ] The test body adds `this.config.activeSupport.cacheFormatVersion = 7.0;` via `t.addToConfig` after the `removeFromConfig`, as Rails does.
- [ ] Test passes; any lib gap it surfaces is fixed or filed.
