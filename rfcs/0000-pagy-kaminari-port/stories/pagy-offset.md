---
title: "Port Pagy's offset family and Pagy::Method"
status: draft
updated: 2026-12-08
rfc: "0000-pagy-kaminari-port"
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

RFC §3. `classes/offset/{offset,countless,countish}.rb`, `paginators/{method,offset,countless,countish}.rb`; `Pagy::Method` registered on controllers via an actionpack `on_load` hook.

## Acceptance criteria

- Their tests (53) pass.
- `this.pagy('offset', scope)` works in a scratch controller test.
