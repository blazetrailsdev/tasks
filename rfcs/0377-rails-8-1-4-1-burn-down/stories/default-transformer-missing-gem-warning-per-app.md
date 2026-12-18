---
title: "A missing image-processing package must be detectable per app (default_transformer_missing_gem_warning)"
status: in-progress
updated: 2026-12-18
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11542
claim: "2026-12-18T00:29:02Z"
assignee: "default-transformer-missing-gem-warning-per-app"
blocked-by: null
closed-reason: null
---

## Context

Rails' `test_default_transformer_missing_gem_warning`
(`vendor/rails/v8.1.4.1/railties/test/application/active_storage/engine_integration_test.rb`) boots an app whose
Gemfile has no `image_processing` and asserts that reading `ActiveStorage.variant_transformer` logs
"Generating image variants require the image_processing gem...".

In trails the load is `await import("@blazetrails/image-processing")` inside
`packages/activestorage/lib/active-storage.ts:521,532`. The specifier resolves from activestorage's own
`node_modules`, so an application that leaves image-processing out of its package.json still finds it and the
warning never fires. The test is skipped as `BLOCKED:` on this story in
`packages/trailties/test/application/active-storage/engine-integration.test.ts`.

The operator declined on 2026-12-17 to extend the `add_gem_stub` ruling (`packages/trailties/CLAUDE.md`,
"A framework package is not stubbed per app (`add_gem_stub`)") to this test.

## Acceptance criteria

- [ ] An application without image-processing in its dependencies gets Rails' warning from the default transformer.
- [ ] "default transformer missing gem warning" runs unskipped and passes.
- [ ] The vips and disabled-processor tests in the same file still pass.
