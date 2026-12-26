---
title: "Port Kaminari's config/views generators and request tests"
status: in-progress
updated: 2026-12-26
rfc: "0283-pagy-kaminari-port"
cluster: km-views
packages: ["kaminari", "trailties"]
deps: ["kaminari-view-helpers"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11870
claim: "2026-12-26T00:26:23Z"
assignee: "kaminari-generators-and-requests"
blocked-by: null
closed-reason: null
---

## Context

RFC §2. `generators/kaminari/{config,views}_generator.rb` and the initializer template. Theme download from `amatsuda/kaminari_themes` is ported; tests stub the network as upstream does.

## Acceptance criteria

- `views_generator_test.rb` (10), `requests/navigation_test.rb` (1), `requests/request_format_test.rb` (1) pass (none touches Haml or Slim).
