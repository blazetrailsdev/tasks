---
title: "Port ViewComponent::Cacheable and CacheDigest from the build's component map"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-features
packages: []
deps: [view-component-compiler, view-component-build-views-sidecars]
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/view_component/v4.25.0/lib/view_component/cacheable.rb:1-236` (`cache_on`, `cache_key`,
`__vc_render_cached`) and `cache_digest.rb:1-565` with
`cache_digest/{dependency_tracking,digestor_lookup,resolver}.rb`.
`CacheDigest.renders_in` / `template_renders_in` (`:160-193`) and
`partition_render_calls` (`:366-470`) parse compiled Ruby with Prism to
find rendered components. RFC §5: the build step's component map already
records every `render(new X(...))` site, so those methods read it, and the
`Prism.parse` calls carry `@missingRailsCall parse — PERMANENT`.

Tests: `cacheable_test.rb` (135), `cacheable_integration_test.rb` (14),
`cacheable_review_test.rb` (21). If the port plus tests exceeds the LOC
ceiling, ship lib plus `cacheable_test.rb` and file the other two as a
follow-up story.

## Acceptance criteria

- `cache_on :user` caches a component's output, keyed by its digest, and a
  change to a rendered child component's template changes the digest.
- The cacheable test files ported, or the remainder filed.
