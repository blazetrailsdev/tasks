---
title: "Vendor inertia_rails v3.24.0 and scaffold @blazetrails/inertia"
status: draft
updated: 2026-12-08
rfc: "0000-inertia-rails-port"
cluster: in-setup
packages: ["inertia"]
deps: []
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

RFC Design §1. Add the `vendor/sources.ts` entry (tag `v3.24.0`, the extraLibPaths in §1, `testPath: "spec"`) and enroll in `parity:api` / `parity:test`. Create `packages/inertia` modelled on `packages/warden`. Port `vendor/inertia_rails/v3.24.0/lib/inertia_rails.rb`, `version.rb`, `configuration.rb`, `errors.rb`, `current.rb`, `engine.rb`, and the `lib/tasks/inertia_rails.rake` install tasks. Port `vendor/inertia_rails/v3.24.0/spec/dummy` to `packages/inertia/test/dummy` as the fixture app for every request spec.

## Acceptance criteria

- `pnpm parity:api --package inertia` and `pnpm parity:test --package inertia` run and list the gem.
- `configuration_spec.rb` (15 examples) passes.
- The dummy app boots in a vitest request test.
