---
title: "Port inertia controller/scaffold generators and page templates"
status: in-progress
updated: 2026-12-26
rfc: "0282-inertia-rails-port"
cluster: in-tooling
packages: ["inertia", "trailties"]
deps: ["inertia-install-generator"]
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

RFC Design §5. `vendor/inertia_rails/v3.24.0/lib/generators/inertia/{controller,scaffold,scaffold_controller}`, `lib/generators/inertia_templates/**`, `lib/generators/inertia_tw_templates/**`, `vendor/inertia_rails/v3.24.0/lib/inertia_rails/generators/{controller,scaffold}_template_base.rb`. Owns `generators/{controller,scaffold}/*_spec.rb` (3).

## Acceptance criteria

- `trails g inertia:scaffold Post title:string` generates a TS controller and React/Vue/Svelte pages that render.
- The spec files pass.
