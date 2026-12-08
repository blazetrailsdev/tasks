---
title: "Port Kaminari's config/views generators and request tests"
status: draft
updated: 2026-12-08
rfc: "0000-pagy-kaminari-port"
cluster: km-views
packages: ["kaminari", "trailties"]
deps: ["kaminari-view-helpers"]
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §2. `generators/kaminari/{config,views}_generator.rb` and the initializer template. Theme download from `amatsuda/kaminari_themes` is ported; tests stub the network as upstream does.

## Acceptance criteria

- `views_generator_test.rb` (10), `requests/navigation_test.rb` (1), `requests/request_format_test.rb` (1) pass; Haml/Slim arms are `PERMANENT-SKIP:`.
