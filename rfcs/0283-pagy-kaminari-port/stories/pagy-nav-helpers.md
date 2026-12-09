---
title: "Port Pagy's nav helpers and support builders"
status: in-progress
updated: 2026-12-09
rfc: "0283-pagy-kaminari-port"
cluster: pg-helpers
packages: ["pagy"]
deps: ["pagy-url-and-data-helpers", "pagy-js-client"]
deps-rfc: []
est-loc: 700
priority: null
pr: trails#11300
claim: "2026-12-09T18:19:10Z"
assignee: "pagy-nav-helpers"
blocked-by: null
closed-reason: null
---

## Context

RFC §3. `helpers/{anchor_tags,series_nav,series_nav_js,input_nav_js,limit_tag_js,info_tag}.rb` and the remaining `support/*`.

## Acceptance criteria

- Their tests (55) pass.
