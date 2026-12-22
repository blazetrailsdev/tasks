---
title: "installed-package-engine-models-seat-without-initializer"
status: in-progress
updated: 2026-12-22
rfc: "0396-package-parity-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11710
claim: "2026-12-22T14:10:33Z"
assignee: "installed-package-engine-models-seat-without-initializer"
blocked-by: null
closed-reason: null
---

## Context

Removing actionmailbox's invented `action_mailbox.app` initializer (`packages/actionmailbox/lib/engine.ts`, `@noRailsEquivalent CONVERGEABLE engine-models-seated-without-invented-initializers`) lets the main autoloader own a package-shipped engine's `app/models`, as Rails' `set_autoload_paths` / `setup_main_autoloader` do (`vendor/rails/v8.1.4.1/railties/lib/rails/engine.rb`). Inside the workspace that works: `reload-reseats-constant.trails.test.ts`, `boot-app-reload`, `view-reloading`, `routing` and `initializers/frameworks` pass (trails#11648).

From installed tarballs it does not. The Generated App Tests job (`scripts/generated-app-smoke.sh`, after `trails build` in `dist/`) boots the production app and raises `NameError: uninitialized constant Blob` from `dist/config/environment.js:5`, during `db:prepare => db:load_config => environment`. The likely site is `Loader.autoloadSubdir` (`packages/zeitwerk/lib/loader.ts`) descending into `@blazetrails/activestorage`'s `app/models/active-storage/blob/` before `blob.js` has seated `ActiveStorage::Blob`. Run: <https://github.com/blazetrailsdev/trails/actions/runs/50704929482/job/156464246655>.

## Acceptance criteria

- [ ] A generated app booted from installed `@blazetrails/*` tarballs (production, `dist/`) seats `ActiveStorage::Blob` and `ActionMailbox::InboundEmail` through the main autoloader with no `action_mailbox.app` initializer.
- [ ] `scripts/generated-app-smoke.sh` passes with the initializer removed.
