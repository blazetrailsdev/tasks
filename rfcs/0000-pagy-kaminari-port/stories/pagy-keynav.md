---
title: "Port Pagy::Keyset::Keynav and the keynav_js paginator"
status: draft
updated: 2026-12-08
rfc: "0000-pagy-kaminari-port"
cluster: pg-paginators
packages: ["pagy"]
deps: ["pagy-keyset", "pagy-js-client", "pagy-nav-helpers"]
deps-rfc: []
est-loc: 550
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §3. `classes/keyset/keynav.rb`, `paginators/keynav_js.rb`.

## Acceptance criteria

- `keynav_test` (29) and `paginators/keynav_test` (10) pass.
