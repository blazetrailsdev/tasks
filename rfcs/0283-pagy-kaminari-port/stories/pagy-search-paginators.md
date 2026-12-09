---
title: "Port Pagy::Search and the five search paginators"
status: closed
updated: 2026-12-09
rfc: "0283-pagy-kaminari-port"
cluster: pg-paginators
packages: ["pagy"]
deps: ["pagy-offset"]
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11300
claim: "2026-12-09T18:19:19Z"
assignee: "pagy-search-paginators"
blocked-by: null
closed-reason: 'PERMANENT: trails ports pagy''s ActiveRecord integration only; the search paginators need elasticsearch-rails, Meilisearch, Searchkick, typesense-rails and ActiveSearch, none of which trails ports (operator, 2026-12-09; packages/pagy/CLAUDE.md, "Search integrations are not ported").'
---

## Context

RFC §3. `classes/offset/search.rb`, `paginators/{rails_active_search,elasticsearch_rails,meilisearch,searchkick,typesense_rails}.rb`, `modules/searcher.rb`, duck-typed, and the five search mocks under `test/unit/mocks`.

## Acceptance criteria

- Their tests (38) and `searcher_test` (4) pass.
