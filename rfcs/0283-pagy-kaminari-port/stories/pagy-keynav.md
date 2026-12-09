---
title: "Port Pagy::Keyset::Keynav and the keynav_js paginator"
status: in-progress
updated: 2026-12-09
rfc: "0283-pagy-kaminari-port"
cluster: pg-paginators
packages: ["pagy"]
deps: ["pagy-keyset", "pagy-js-client", "pagy-nav-helpers"]
deps-rfc: []
est-loc: 550
priority: null
pr: trails#11300
claim: "2026-12-09T18:19:05Z"
assignee: "pagy-keynav"
blocked-by: null
closed-reason: null
---

## Context

RFC §3. `classes/keyset/keynav.rb`, `paginators/keynav_js.rb`.

## Acceptance criteria

- `keynav_test` (29) and `paginators/keynav_test` (10) pass.
