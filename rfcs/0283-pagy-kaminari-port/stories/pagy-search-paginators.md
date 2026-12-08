---
title: "Port Pagy::Search and the five search paginators"
status: draft
updated: 2026-12-08
rfc: "0283-pagy-kaminari-port"
cluster: pg-paginators
packages: ["pagy"]
deps: ["pagy-offset"]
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

RFC §3. `classes/offset/search.rb`, `paginators/{rails_active_search,elasticsearch_rails,meilisearch,searchkick,typesense_rails}.rb`, `modules/searcher.rb`, duck-typed, and the five search mocks under `test/unit/mocks`.

## Acceptance criteria

- Their tests (38) and `searcher_test` (4) pass.
