---
title: "Port the rest of jsonapi-renderer"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: setup
packages: ["jsonapi-renderer"]
deps: ["jsonapi-renderer-include-directive"]
deps-rfc: []
est-loc: 850
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The gem's own document renderer. active_model_serializers does not call it, so nothing in this
RFC depends on this story. It is here so that the package is the whole gem.

`CachedResourcesProcessor` calls `fetch_multi`, which is async in trails, so `render` is async
when a cache is given. The arrays used as Hash and Set keys (`[type, id]`) need Ruby's equality
by value: use ruby-compat's `Hash`.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/jsonapi-renderer/v0.2.2/lib/jsonapi/`:

- `renderer.rb` (12 lines)

`vendor/jsonapi-renderer/v0.2.2/lib/jsonapi/renderer/`:

- `document.rb` (83 lines)
- `resources_processor.rb` (66 lines)
- `simple_resources_processor.rb` (17 lines)
- `cached_resources_processor.rb` (38 lines)

`vendor/jsonapi-renderer/v0.2.2/spec/`:

- `renderer_spec.rb` (406 lines, 14 tests)
- `caching_spec.rb` (94 lines, 1 test)
- `spec_helper.rb` (113 lines)

## Acceptance criteria

- [ ] `render` awaits the cache, and the caching spec passes against a trails cache store.
- [ ] The package has no `unportedFiles` rows left, and is at 100% on both comparisons.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
