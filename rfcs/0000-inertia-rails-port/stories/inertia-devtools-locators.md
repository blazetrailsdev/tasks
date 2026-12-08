---
title: "Port Devtools redaction, prop classifier and source/route locators"
status: draft
updated: 2026-12-08
rfc: "0000-inertia-rails-port"
cluster: in-features
packages: ["inertia"]
deps: ["inertia-devtools"]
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

RFC Design §3. `vendor/inertia_rails/v3.24.0/lib/inertia_rails/devtools/{redaction,prop_classifier,source_locator,route_locator}.rb`. `source_locator` / `route_locator` read the V8 stack and trails source maps instead of `caller_locations` / `source_location`; any call with no equivalent is receipted `@missingRailsCall … — PERMANENT`. Owns `spec/inertia/devtools/{redaction,source_locator}_spec.rb` (9).

## Acceptance criteria

- Recorded entries carry redacted props, prop classifications and the controller source location.
- `redaction_spec.rb` and `source_locator_spec.rb` pass or carry `PERMANENT-SKIP:`.
- `pnpm parity:api` shows no missing methods for `devtools/`.
