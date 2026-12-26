---
title: "Port Devtools redaction, prop classifier and source/route locators"
status: in-progress
updated: 2026-12-26
rfc: "0282-inertia-rails-port"
cluster: in-features
packages: ["inertia"]
deps: ["inertia-devtools"]
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11896
claim: "2026-12-26T18:40:19Z"
assignee: "inertia-controller"
blocked-by: null
closed-reason: null
---

## Context

RFC Design §3. `vendor/inertia_rails/v3.24.0/lib/inertia_rails/devtools/{redaction,prop_classifier,source_locator,route_locator}.rb`. `source_locator` and `route_locator` read the V8 stack and trails source maps instead of `caller_locations` / `source_location`. Any call with no equivalent is receipted `@missingRailsCall … — PERMANENT`. Owns `devtools/{redaction,source_locator}_spec.rb` (9).

## Acceptance criteria

- Recorded entries carry redacted props, prop classifications and the controller source location.
- `redaction_spec.rb` and `source_locator_spec.rb` pass.
- `pnpm parity:api` shows no missing methods for `devtools/`.
