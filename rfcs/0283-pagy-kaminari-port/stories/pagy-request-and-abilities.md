---
title: "Port Pagy::Request, Linkable, Countable and B64"
status: in-progress
updated: 2026-12-09
rfc: "0283-pagy-kaminari-port"
cluster: pg-core
packages: ["pagy", "rack"]
deps: ["pagy-vendor-and-package"]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11300
claim: "2026-12-09T18:19:16Z"
assignee: "pagy-request-and-abilities"
blocked-by: null
closed-reason: null
---

## Context

RFC §3. `classes/request.rb`, `abilities/{linkable,countable}.rb`, `modules/b64.rb`. `rangeable`/`shiftable` go to `pagy-offset` and `searcher` to `pagy-search-paginators` (their tests need those classes).

## Acceptance criteria

- `request_test` (20), `linkable_test` (20), `countable_test` (7), `b64_test` (6) and `pagy_test` (10) pass.
