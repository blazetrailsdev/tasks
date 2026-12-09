---
title: "Port Pagy::Keyset and its ActiveRecord adapter"
status: in-progress
updated: 2026-12-09
rfc: "0283-pagy-kaminari-port"
cluster: pg-paginators
packages: ["pagy", "activerecord"]
deps: ["pagy-offset"]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11300
claim: "2026-12-09T18:19:07Z"
assignee: "pagy-keyset"
blocked-by: null
closed-reason: null
---

## Context

RFC §3. `classes/keyset/keyset.rb`, `adapters/active_record.rb`, `paginators/keyset.rb`. `adapters/sequel.rb` is PERMANENT (§5).

## Acceptance criteria

- `keyset_test` (21), `active_record_test` (11), `paginators/keyset_test` (5) pass; `sequel_test` (11) is `PERMANENT-SKIP:`.
