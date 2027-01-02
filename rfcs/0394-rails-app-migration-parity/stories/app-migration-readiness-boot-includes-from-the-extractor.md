---
title: "Readiness takes boot-time includes from the extractor, not a hand list"
status: in-progress
updated: 2027-01-02
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps:
  - attribute-on-load-include-to-hook-target-class
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12228
claim: "2027-01-02T19:11:32Z"
assignee: "app-migration-readiness-boot-includes-from-the-extractor"
blocked-by: null
closed-reason: null
---

## Context

`BOOT_INCLUDES` in `packages/parity/lib/api-compare/readiness-manifest.ts` lists by hand
what Rails mixes in at boot, because `rails-api.json` does not have it:

- `ActiveStorage::Attached::Model` into `ActiveRecord::Base`
  (`vendor/rails/v8.1.4.1/activestorage/lib/active_storage/engine.rb:176`)
- `ActionText::Attribute` into `ActiveRecord::Base`
  (`vendor/rails/v8.1.4.1/actiontext/lib/action_text/engine.rb:31`)
- `ActionText::ContentHelper` into the views (`engine.rb:63`)
- the route helpers into controllers, mailers and views
  (`vendor/rails/v8.1.4.1/actionpack/lib/abstract_controller/railties/routes_helpers.rb:18`)
- `Integration::Session` behind `IntegrationTest`'s `method_missing`
  (`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/testing/integration.rb:443`)

A hand list goes stale at the next Rails bump. `attribute-on-load-include-to-hook-target-class`
(RFC "Parity checks give right answers") makes the extractor attribute an `include` in an `on_load` block to the hook's
class. The manifest already reads the extractor's `bootMixins`.

## Acceptance criteria

- [ ] Once that story is in, the `on_load` rows are deleted from `BOOT_INCLUDES` and the
      manifest takes them from `rails-api.json`.
- [ ] A row that no `on_load` block gives stays, and a test fails when a module it names is
      not in the manifest.
- [ ] The readiness lines on Campfire do not change.
