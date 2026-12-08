---
title: "Port kaminari-activerecord (page scope and relation methods)"
status: draft
updated: 2026-12-08
rfc: "0000-pagy-kaminari-port"
cluster: km-core
packages: ["kaminari", "activerecord"]
deps: ["kaminari-models"]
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

RFC §2. `kaminari-activerecord/lib/**`: the `inherited` hook that defines `page`, `ActiveRecordRelationMethods` (`total_count` caching, `without_count`). Async count readers per Open question 2.

## Acceptance criteria

- `active_record_relation_methods_test` (30), `paginable_without_count_test` (9), `inherited_test` (2) pass.
