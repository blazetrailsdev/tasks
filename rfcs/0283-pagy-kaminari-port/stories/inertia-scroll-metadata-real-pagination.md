---
title: "Run inertia's ScrollMetadata adapters against the real Kaminari and Pagy"
status: done
updated: 2026-12-29
rfc: "0283-pagy-kaminari-port"
cluster: pg-integration
packages: ["inertia", "kaminari", "pagy"]
deps: ["kaminari-activerecord", "pagy-offset"]
deps-rfc: ["0282-inertia-rails-port"]
est-loc: 250
priority: null
pr: trails#11896
claim: "2026-12-29T17:12:50Z"
assignee: "inertia-scroll-metadata-real-pagination"
blocked-by: null
closed-reason: null
---

## Context

RFC Non-goals, Open question 2. RFC 0282 tests `ScrollMetadata::{KaminariAdapter,PagyAdapter}` with fixtures (0282 §8). Make `KaminariAdapter#call` await `prev_page`/`next_page`, which are async in `@blazetrails/kaminari` (awaiting a plain value is a no-op, so 0282's stubbed specs still pass). Replace the dummy-app fixtures with `@blazetrails/kaminari` and `@blazetrails/pagy` as dev dependencies.

## Acceptance criteria

- The inertia dummy-app scroll-prop actions paginate real Kaminari relations and real Pagy objects, and the request specs that hit them pass.
- The `test/support` Pagy/Kaminari fixtures are deleted.
- `scroll_metadata_spec` still passes.
