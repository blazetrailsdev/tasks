---
title: "Port the inertia:install generator and client entrypoint wiring"
status: in-progress
updated: 2026-12-26
rfc: "0282-inertia-rails-port"
cluster: in-tooling
packages: ["inertia", "trailties", "vite-trails"]
deps: ["inertia-renderer"]
deps-rfc: []
est-loc: 800
priority: null
pr: trails#11896
claim: "2026-12-26T18:40:19Z"
assignee: "inertia-controller"
blocked-by: null
closed-reason: null
---

## Context

RFC Design §5. `vendor/inertia_rails/v3.24.0/lib/generators/inertia/install/**` (the generator, `frameworks.yml`, `js_package_manager.rb`, `helpers.rb`, and the React/Vue/Svelte/Tailwind templates) and `vendor/inertia_rails/v3.24.0/lib/inertia_rails/generators/helper.rb`. Wires the upstream `@inertiajs/*` client packages through vite-trails. The `--vite` vite_rails install arm is PERMANENT (§8). Owns `install_generator_spec.rb` and `generators_helper_spec.rb` (12).

## Acceptance criteria

- `trails g inertia:install --framework react --typescript` produces an app that renders the example page under `bin/dev`.
- Both spec files pass, with the vite_rails arm marked `PERMANENT-SKIP:`.
