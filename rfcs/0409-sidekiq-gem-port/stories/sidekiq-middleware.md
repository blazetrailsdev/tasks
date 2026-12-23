---
title: "Port the middleware chain, CurrentAttributes and I18n middleware"
status: draft
updated: 2026-12-23
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-core
packages: [sidekiq]
deps: [sidekiq-parity-setup-findings]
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

`middleware/{chain,current_attributes,i18n,modules}.rb` (394 lines). `Config` builds the client and server chains (`config.rb:120-126`), so this comes first.

## Acceptance criteria

- [ ] The four files are ported.
- [ ] Focused tests cover adding, inserting, removing and invoking middleware.
- [ ] `parity:api` lists no missing member in these files.

## Notes

The upstream tests use a Processor and are ported in `sidekiq-processor-and-middleware-tests`.
