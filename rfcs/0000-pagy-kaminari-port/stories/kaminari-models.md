---
title: "Port Kaminari's page-scope, configuration and array models"
status: draft
updated: 2026-12-08
rfc: "0000-pagy-kaminari-port"
cluster: km-core
packages: ["kaminari"]
deps: ["kaminari-vendor-and-package"]
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §2. `models/{page_scope_methods,configuration_methods,array_extension}.rb`, `Kaminari.paginate_array`.

## Acceptance criteria

- `models/array_test.rb` (48) and `models/configuration_methods_test.rb` (12) pass.
