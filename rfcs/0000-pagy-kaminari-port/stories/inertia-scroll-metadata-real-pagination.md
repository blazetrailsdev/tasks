---
title: "Run inertia's ScrollMetadata adapters against the real Kaminari and Pagy"
status: draft
updated: 2026-12-08
rfc: "0000-pagy-kaminari-port"
cluster: pg-integration
packages: ["inertia", "kaminari", "pagy"]
deps: ["kaminari-activerecord", "pagy-offset"]
deps-rfc: ["0282-inertia-rails-port"]
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC Motivation, Non-goals. RFC 0282 tests `ScrollMetadata::{KaminariAdapter,PagyAdapter}` with fixtures (0282 §8). Replace the dummy-app fixtures with `@blazetrails/kaminari`/`@blazetrails/pagy` as dev dependencies; the adapters stay duck-typed.

## Acceptance criteria

- The inertia dummy-app actions that paginate use the real packages and their specs pass.
- The `test/support` Pagy/Kaminari fixtures are deleted.
