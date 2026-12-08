---
title: "Port inertia testing.rb and rspec.rb as @blazetrails/inertia/testing"
status: draft
updated: 2026-12-08
rfc: "0000-inertia-rails-port"
cluster: in-core
packages: ["inertia"]
deps: ["inertia-renderer"]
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

RFC Design §4. `vendor/inertia_rails/v3.24.0/lib/inertia_rails/testing.rb`, `rspec.rb`, `rspec/deprecated.rb` → `packages/inertia/lib/{testing,rspec}.ts`, exported from `@blazetrails/inertia/testing`. The RSpec matchers become Vitest custom matchers registered by `@blazetrails/inertia/testing/vitest`. `@blazetrails/vitest-matchers` is not touched. Specs are owned by `inertia-rspec-helper-test`.

## Acceptance criteria

- `expect(response).toRenderComponent('X')` and the other ported matchers work in a scratch test.
- `pnpm parity:api` scores `testing.rb` and `rspec.rb` under `inertia` with no missing methods.
