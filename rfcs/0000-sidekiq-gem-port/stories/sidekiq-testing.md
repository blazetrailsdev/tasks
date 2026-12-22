---
title: "Port the fake and inline testing modes"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-jobs
packages: [sidekiq]
deps: [sidekiq-job]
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

`test_api.rb` (331 lines), `testing.rb` and `testing/inline.rb`. The mode is global or held in a thread-local for the length of a block.

## Acceptance criteria

- [ ] The files are ported.
- [ ] `testing_test.rb` (8), `testing_fake_test.rb` (18) and `testing_inline_test.rb` (4) are ported under their Ruby names and pass.
- [ ] A block-scoped mode does not leak into code running concurrently.
- [ ] `parity:api` lists no missing member in these files.
