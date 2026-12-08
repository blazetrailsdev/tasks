---
title: "Port Pagy's URL, data and header helpers"
status: draft
updated: 2026-12-08
rfc: "0000-pagy-kaminari-port"
cluster: pg-helpers
packages: ["pagy"]
deps: ["pagy-request-and-abilities", "pagy-i18n"]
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

RFC §3. `helpers/{page_url,urls_hash,data_hash,headers_hash}.rb`, `support/a_lambda.rb`.

## Acceptance criteria

- Their tests (38) pass.
