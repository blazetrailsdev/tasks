---
title: "Port ViewComponent::Cacheable (cache_on, cache_key, cached render)"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-features
packages: ["view-component"]
deps: ["view-component-compiler"]
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/view_component/v4.25.0/lib/view_component/cacheable.rb:1-236`:

- `cache_on` and its `if:` / `unless:` conditions (`:57-110`);
- `cache_key` (`:125-154`);
- `__vc_render_cached` (`:160-186`) and the condition helpers (`:188-236`).

`Base#render_in` branches on `__vc_cache_output` (`base.rb:129-133`), which
`Compiler#compile` sets (`compiler.rb:53`). Until `view-component-cache-digest`
lands, `cache_key` digests only the component's own template, under a
`CONVERGEABLE view-component-cache-digest` receipt.

## Acceptance criteria

- `cache_on :user` caches a component's output through `Rails.cache`,
  honouring `if:` / `unless:` and caller-set slots.
- `parity:api:calls` is clean for `cacheable.rb`, apart from the receipted
  digest call.
