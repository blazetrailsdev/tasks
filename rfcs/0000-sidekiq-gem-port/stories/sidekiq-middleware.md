---
title: "Port the middleware chain, CurrentAttributes and I18n middleware"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-core
packages: [sidekiq]
deps: [sidekiq-config-capsule-component]
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`middleware/{chain,current_attributes,i18n,modules}.rb` (394 lines).

## Acceptance criteria

- [ ] The four files are ported.
- [ ] `middleware_test.rb` (9) and `current_attributes_test.rb` (7) are ported under their Ruby names and pass.
- [ ] `parity:api` lists no missing member in these files.
