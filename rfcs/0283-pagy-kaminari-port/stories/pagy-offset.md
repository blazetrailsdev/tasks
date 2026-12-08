---
title: "Port Pagy's offset family and Pagy::Method"
status: draft
updated: 2026-12-08
rfc: "0283-pagy-kaminari-port"
cluster: pg-paginators
packages: ["pagy", "activerecord", "actionpack"]
deps: ["pagy-request-and-abilities"]
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §3. `classes/offset/{offset,countless,countish}.rb`, `abilities/{rangeable,shiftable}.rb`, `paginators/{method,offset,countless,countish}.rb`, and `test/unit/mocks/app.rb` (its groupdate `group_by_period` hand-written over the fixture rows, deviation noted); `Pagy::Method` registered on controllers via an actionpack `on_load` hook.

## Acceptance criteria

- Offset class tests (26), `paginators/{offset,countless,countish}_test` (22), `rangeable_test` (4), `shiftable_test` (4) pass. `method_test` belongs to `pagy-cross-cutting-tests`.
- `this.pagy('offset', scope)` works in a scratch controller test.
