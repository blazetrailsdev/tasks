---
title: "Port ViewComponent::CacheDigest from the build step's component map"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-features
packages: ["view-component"]
deps: [view-component-cacheable, view-component-build-views-sidecars]
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/view_component/v4.25.0/lib/view_component/cache_digest.rb:1-565` and
`cache_digest/{dependency_tracking,digestor_lookup,resolver}.rb` (421
lines). `registry` / `register` / `virtual_path_for` (`:63-106`),
`digest` (`:247-270`), `install!` (`:272-281`), `precompute!`
(`:339-364`). `renders_in` / `template_renders_in` (`:160-193`) and
`partition_render_calls` (`:366-470`) parse compiled Ruby with Prism.
RFC §5: those read the `render(new X(...))` sites the build step records
(`renderSite`, `packages/trails-tsc/lib/build-views.ts:1076`), and each
`Prism.parse` site carries `@missingRailsCall parse — PERMANENT`, as
actionview's `Template#spot` does.

## Acceptance criteria

- Changing a child component's template changes its parent's digest.
- The engine's eager-load initializer calls `precompute!` when
  `cacheTemplateLoading` is on (`engine.rb:103-105`).
- The `cacheable.rb` receipt left by `view-component-cacheable` is removed.
