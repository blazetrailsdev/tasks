---
title: "Vendor inertia_rails v3.24.0 and scaffold @blazetrails/inertia"
status: in-progress
updated: 2026-12-26
rfc: "0282-inertia-rails-port"
cluster: in-setup
packages: ["inertia"]
deps: []
deps-rfc: []
est-loc: 700
priority: null
pr: trails#11896
claim: "2026-12-26T18:40:19Z"
assignee: "inertia-controller"
blocked-by: null
closed-reason: null
---

## Context

RFC Design §1. Add the `vendor/sources.ts` entry (tag `v3.24.0`, §1 extraLibPaths, `testPath: "spec"`) and enroll in `parity:api` / `parity:test`. Create `packages/inertia` modelled on `packages/warden`, with the `./testing` subpath export (§4). Port `vendor/inertia_rails/v3.24.0/lib/inertia_rails.rb`, `vendor/inertia_rails/v3.24.0/lib/inertia_rails/version.rb`, `configuration.rb`, `errors.rb`, `current.rb`, `lib/tasks/inertia_rails.rake`, and the `Engine` class with no initializers except `better_errors`, receipted `@missingRailsCall … — PERMANENT` (§8). Other initializers land with their owners (§1 table). Owns `configuration_spec.rb` (35, a unit spec that needs no dummy app).

## Acceptance criteria

- `pnpm parity:api --package inertia` and `pnpm parity:test --package inertia` run and list the gem.
- `configuration_spec.rb` (35 examples) passes.
