---
title: "Port Kaminari's page-scope, configuration and array models"
status: in-progress
updated: 2026-12-26
rfc: "0283-pagy-kaminari-port"
cluster: km-core
packages: ["kaminari"]
deps: ["kaminari-vendor-and-package"]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11870
claim: "2026-12-26T00:26:08Z"
assignee: "kaminari-models"
blocked-by: null
closed-reason: null
---

## Context

RFC §2. `models/{page_scope_methods,configuration_methods,array_extension}.rb`, `Kaminari.paginate_array`.

## Acceptance criteria

- `models/array_test.rb` (48) and `models/configuration_methods_test.rb` (12) pass.
