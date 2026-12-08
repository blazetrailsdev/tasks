---
title: "Port ViewComponent::CacheDigest from the build step's component map"
status: draft
updated: 2026-12-08
rfc: "0281-view-component-gem-port"
cluster: vc-features
packages: ["view-component"]
deps: ["view-component-cacheable", "view-component-engine", "view-component-build-views-sidecars"]
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/view_component/v4.25.0/lib/view_component/cache_digest.rb:1-565` and `cache_digest/{dependency_tracking,digestor_lookup,resolver}.rb`
(421 lines):

- `registry`, `register` and `virtual_path_for` (`:63-106`);
- `digest` (`:247-270`), `install!` (`:272-281`) and `precompute!`
  (`:339-364`);
- `renders_in` / `template_renders_in` (`:160-193`) and
  `partition_render_calls` (`:366-470`), which parse compiled Ruby with Prism.

Per RFC §5, the Prism-based methods read the component map's render sites
instead, and each `Prism.parse` carries `@missingRailsCall parse — PERMANENT`.
This story also adds the engine's `view_component.cache_digest` initializer
(`engine.rb:12-14`) and the `precompute!` call in `eager_load_actions`
(`:103-105`).

## Acceptance criteria

- Changing a child component's template changes its parent's digest.
- Booting with `cacheTemplateLoading` precomputes the digests.
- The `CONVERGEABLE` receipt left in `cacheable.ts` is removed.
