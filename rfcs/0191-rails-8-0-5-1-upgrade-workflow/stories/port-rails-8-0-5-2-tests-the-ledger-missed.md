---
title: "port-rails-8-0-5-2-tests-the-ledger-missed"
status: in-progress
updated: 2026-12-04
rfc: "0191-rails-8-0-5-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 2
pr: trails#11116
claim: "2026-12-04T21:24:16Z"
assignee: "activestorage-proxy-rotated-session-cookie-test"
blocked-by: null
closed-reason: null
---

## Context

`bump-ledger-misses-tests-added-outside-ledgered-files` found that the
v8.0.2 → v8.0.5.2 burn-down stories dropped every added test in a test file
that had a convention TS file, because the dry run's test comparison runs
without `--missing` (`packages/parity/lib/bump-dry-run/steps.ts:60`) and
`generate-stories.ts`'s `missingOf` read the absent list as "nothing missing".
Checking the other packages (upstream `git diff --diff-filter=AM v8.0.2
v8.0.5.2 -- '*/test/*'` against `pnpm parity:test -- --missing` on
2026-12-04), these missing tests' descriptions do not appear in the v8.0.2
file and are likely added by the bump (a looped or interpolated name may be a
false positive; confirm each against `vendor/rails/v8.0.5.2/`):

- `activesupport/test/cache/stores/mem_cache_store_test.rb`: "clear also
  clears local cache", "falls back to default value when client raises
  connection pool timeout error", "falls back to default value when client
  raises connection pool error"
- `railties/test/application/configuration_test.rb`: "ActiveStorage.ffmpeg_allowed_formats
  restricts ffmpeg to common media formats by default", "… can be configured",
  "… can be extended", "… can be disabled", "renders an exception on pending
  migration" (and "for multiple DBs"), "active job adapter is async in
  development" / "in production", "config.action_controller.live_streaming_excluded_keys
  configures ActionController::Live", the `config.autoload_lib(_once)` ignore variants
- `railties/test/engine/lazy_route_set_test.rb`: "app lazily loads routes when polymorphic_url is called"
- `railties/test/generators/app_generator_test.rb`: "application new exits with
  non zero code on invalid application name", "… when generating inside
  existing rails directory", "application new show help message inside
  existing rails directory", "devcontainer supports pretend"

## Acceptance criteria

- [ ] Each test above that upstream added between v8.0.2 and v8.0.5.2 is ported by name, or filed with its reason
- [ ] A test above that predates v8.0.2 is dropped from this list in the PR body
