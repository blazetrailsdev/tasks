---
title: "Campfire: port script/admin/reset-password and the performance tests"
status: claimed
updated: 2026-12-12
rfc: "0262-campfire-port"
cluster: null
packages: []
deps:
  - campfire-solid-stack-tables-and-worker
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: "2026-12-12T13:37:56Z"
assignee: "addressable-uri-idna-normalize-origin-and-equality"
blocked-by: null
closed-reason: null
---

## Context

`campfire-system-tests` lists `test/script/` and `test/performance/`, and neither is ported: `vendor/campfire/v1.5.13/test/script/admin/reset_password_test.rb` with `vendor/campfire/v1.5.13/script/admin/reset-password`, and `vendor/campfire/v1.5.13/test/performance/`.

## Acceptance criteria

- `script/admin/reset-password` is ported and its test passes.
- The `test/performance/` files are ported and run.
