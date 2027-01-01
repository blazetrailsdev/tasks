---
title: "init claims the routes of engines, and an unversioned new_framework_defaults.rb"
status: in-progress
updated: 2027-01-01
rfc: "0478-app-parity-on-large-apps"
cluster: extraction
packages: ["app-parity"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12186
claim: "2027-01-01T21:59:04Z"
assignee: "aasm-callbacks-are-not-model-macros"
blocked-by: null
closed-reason: null
---

## Context

Two files of an app that the setup of `trails-parity` misses:

- `engines/shop/config/routes.rb`. `init` claims the models, controllers, jobs and tests of an
  engine, and not its routes, so they are in the `unread` list and in no total. `detectPaths`
  (`packages/app-parity/lib/init.ts`) globs `app`, `lib`, `test` and `spec` of an engine, and no
  `config`.
- `config/initializers/new_framework_defaults.rb`, without a version, as Rails 5.0 named it.
  `FRAMEWORK_DEFAULTS` (`packages/app-parity/lib/rails-version.ts:16`) needs the underscore and a
  version, so the file counts as an initializer to port and is not named as an unfinished
  upgrade.

## Acceptance criteria

- [ ] `init` adds `engines/*/config/routes.rb` and `engines/*/config/routes/**` to
      `levels.routes.paths` when an engine or pack has such a file, and the routes are counted.
- [ ] `new_framework_defaults.rb` is treated as the versioned files are, in the report's second
      line and in the `config` level.
