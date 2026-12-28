---
title: "Tests and docs for fixes that landed without them"
status: draft
updated: 2026-12-28
rfc: "0357-trailties"
cluster: null
packages:
  ["activerecord", "trailties", "actionview", "trails-tsc", "vite-trails", "devise", "website"]
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

On 2026-12-27, 18 stories were closed because trails main already had the fix. Seven of the fixes have no test, or a test that misses the reported case, and three passages of docs still describe the old behaviour. Checked at trails `dfe898c189`. No framework behaviour changes here, apart from the import order in item 6.

Tests to add:

1. A `has_many` read whose target class was never reflected. Rails selects `"stories".*` and reflects the target on first use (`load_schema!`, `vendor/rails/v8.1.4.1/activerecord/lib/active_record/model_schema.rb:604`). From `cold-association-target-selects-no-columns`.
2. The Active Job hook on `action_dispatch_integration_test`. `packages/trailties/lib/trailties/active-job.ts:119` now loads `ActiveJob.TestHelper` before it registers the hook, so importing `@blazetrails/actionpack/testing` after boot works. Rails: `vendor/rails/v8.1.4.1/activejob/lib/active_job/railtie.rb:77`. From `activejob-trailtie-test-helper-hook-depends-on-import-order`.
3. `data: { sortMenu: true }` renders `data-sort-menu` (`packages/actionview/lib/helpers/tag-helper.ts:745`; Rails dasherizes at `vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/tag_helper.rb:322`). From `tag-helper-data-camelcase-key-emits-camel-attribute`.
4. Reading compiled views while a build runs. `publishViews` (`packages/trails-tsc/lib/build-views.ts:295`) stages the output and renames file by file. From `build-views-wipes-its-output-under-running-readers`.
5. With `config.logger` set in an environment file, boot opens no `log/<env>.log` (`packages/trailties/lib/application/bootstrap.ts:68`; Rails `vendor/rails/v8.1.4.1/railties/lib/rails/application/bootstrap.rb:34`). From `production-boot-opens-log-file-despite-config-logger`.
6. `css:install:tailwind` over the generated `vite.config.ts`. `packages/vite-trails/test/css-install.trails.test.ts` uses a hand-written config. `packages/vite-trails/lib/tasks/css.rake.ts:48` also puts its import on line 1, above the template's `/// <reference types="vitest/config" />`, and a triple-slash directive only counts at the top of a file. `setupViteConfig` (`packages/vite-trails/lib/cli.ts:143`) inserts before the first import instead. From `css-install-tailwind-edits-the-generated-vite-config`.
7. Devise's own views in a generated app that never ran `devise:views`. `packages/devise-two-factor/test/generators/generated-app.trails.test.ts` runs that generator first. From `devise-views-load-from-the-built-package`.

Docs to correct:

- `examples/cloudflare-worker/README.md:63` says every boot reports it cannot open the log file. It no longer does.
- `examples/cloudflare-worker/README.md:64` says `flash()` is not available in a view. `await flash` works.
- `packages/website/docs/guides/engines.md:133` marks the mount example `typecheck:skip`. `Engine.call` now returns `Promise<RackResponse>` (`packages/trailties/lib/engine.ts:79`), which was the reason for it.

## Acceptance criteria

- [ ] Each of the seven cases has a test. TS-only cases go in a `.trails.test.ts` file, on canonical models and fixtures.
- [ ] Each test is shown to fail when its fix is undone locally.
- [ ] After `css:install:tailwind`, the reference directive is still the first line of the generated `vite.config.ts`, before and after `vite:install`.
- [ ] The two README rows are removed or corrected, and name no closed story.
- [ ] The mount example in the engines guide is type-checked, or the story records what still stops it.
