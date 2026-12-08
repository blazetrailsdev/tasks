---
title: "Port InertiaRails::PropsResolver, DottedKeys and PartialFilter"
status: draft
updated: 2026-12-08
rfc: "0000-inertia-rails-port"
cluster: in-core
packages: ["inertia"]
deps: ["inertia-prop-types"]
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC Design §2. `vendor/inertia_rails/v3.24.0/lib/inertia_rails/props_resolver.rb` and `props_resolver/{dotted_keys,partial_filter}.rb`. Owns `spec/inertia/props_resolver/dotted_keys_spec.rb` (27). `props_resolver_spec.rb` is owned by the `inertia-props-resolver-test-*` stories.

## Acceptance criteria

- `dotted_keys_spec.rb` (27 examples) passes.
- Partial reload headers (`X-Inertia-Partial-Data`, `-Except`, `-Component`, `X-Inertia-Reset`) filter props as the gem does.
