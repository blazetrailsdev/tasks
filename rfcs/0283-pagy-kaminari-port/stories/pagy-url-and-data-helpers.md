---
title: "Port Pagy's URL, data and header helpers"
status: in-progress
updated: 2026-12-09
rfc: "0283-pagy-kaminari-port"
cluster: pg-helpers
packages: ["pagy"]
deps: ["pagy-offset", "pagy-i18n"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11300
claim: "2026-12-09T18:19:25Z"
assignee: "pagy-url-and-data-helpers"
blocked-by: null
closed-reason: null
---

## Context

RFC §3. `helpers/{page_url,urls_hash,data_hash,headers_hash}.rb`, `support/a_lambda.rb`.

## Acceptance criteria

- Their tests (38) pass.
