---
title: "Port Client"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-core
packages: [sidekiq]
deps: [sidekiq-middleware, sidekiq-job-util]
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`client.rb` (306 lines): `push`, `push_bulk`, `cancel!` and `via`.

## Acceptance criteria

- [ ] The file is ported.
- [ ] The 59 tests of `client_test.rb` are ported under their Ruby names and pass.
- [ ] The JSON written to Redis has the same keys and value types as Ruby Sidekiq's.
- [ ] `parity:api` lists no missing member in these files.
