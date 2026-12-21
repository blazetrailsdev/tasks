---
title: "trailties-i18n-initializer-load-path-and-reload"
status: in-progress
updated: 2026-12-21
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11653
claim: "2026-12-21T03:50:53Z"
assignee: "debug-exceptions-autoload-before-sync-build-stack"
blocked-by: null
closed-reason: null
---

## Context

`packages/trailties/test/application/initializers/i18n.test.ts` keeps 6 `it.skip` (lines 70-198) with no owner.
Rails: `vendor/rails/v8.1.4.1/railties/test/application/initializers/i18n_test.rb`. Un-skipped on trails
(2026-12-19) they fail:

- "locale files should be added to the load path", "load_path handles Pathname argument correctly",
  "load_path is populated before eager loaded models": the `config.i18n.load_path` entries from
  `config/*.yml` do not reach `I18n.load_path` (deep-equal mismatch).
- "locales are reloaded if they change between requests", "new locale files are loaded",
  "I18n.load_path is reloaded": `Trails.application.routes.draw is not a function` in the test body; the
  reloader path (`i18n_railtie.rb` `setup_i18n_config` file watcher) is untested.

## Acceptance criteria

- [ ] The 6 tests run un-skipped and pass, or are parked under a `PERMANENT-SKIP:` naming a ratified CLAUDE.md section.
