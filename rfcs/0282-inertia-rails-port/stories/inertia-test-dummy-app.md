---
title: "Port the inertia spec dummy-app shell and spec/support"
status: in-progress
updated: 2026-12-26
rfc: "0282-inertia-rails-port"
cluster: in-setup
packages: ["inertia", "trailties", "actionpack"]
deps: ["inertia-vendor-and-package"]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11896
claim: "2026-12-26T18:40:19Z"
assignee: "inertia-controller"
blocked-by: null
closed-reason: null
---

## Context

RFC Design §1. Port the `vendor/inertia_rails/v3.24.0/spec/dummy` shell (config, environments, application controller, layouts, an empty `routes.rb`) and `vendor/inertia_rails/v3.24.0/spec/support/**`, including `shared_examples.rb`, into `packages/inertia/test/{dummy,support}`. Do not port the 13 feature controllers. Each spec story ports the ones its examples hit. Add `test/support` fixtures shaped like `Pagy` and `Kaminari::PageScopeMethods` (§8).

## Acceptance criteria

- A vitest request test boots the dummy app and gets a 404 from the empty routes.
- The shared examples are importable from `test/support`.
