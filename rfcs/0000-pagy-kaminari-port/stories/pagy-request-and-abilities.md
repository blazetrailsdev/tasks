---
title: "Port Pagy::Request, the ability mixins, B64 and Searcher"
status: draft
updated: 2026-12-08
rfc: "0000-pagy-kaminari-port"
cluster: pg-core
packages: ["pagy", "rack"]
deps: ["pagy-vendor-and-package"]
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

RFC §3. `classes/request.rb`, `abilities/{linkable,countable,rangeable,shiftable}.rb`, `modules/{b64,searcher}.rb`.

## Acceptance criteria

- Their tests (65) pass.
