---
title: "Port the fake and inline testing modes, and the Active Job tests"
status: done
updated: 2026-12-30
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-jobs
packages: [sidekiq]
deps: [sidekiq-api-sets]
deps-rfc: []
est-loc: 700
priority: null
pr: sidekiq#19
claim: "2026-12-27T00:58:35Z"
assignee: "sidekiq-testing"
blocked-by: null
closed-reason: null
---

## Context

`test_api.rb` (331 lines), `testing.rb` and `testing/inline.rb`. The mode is global or held in a thread-local for the length of a block.

## Acceptance criteria

- [ ] The files are ported.
- [ ] `testing_test.rb` (8), `testing_fake_test.rb` (18), `testing_inline_test.rb` (4), `active_job_adapter_test.rb` (12) and `rails_test.rb` (3) are ported under their Ruby names and pass.
- [ ] A block-scoped mode does not leak into code running concurrently.
- [ ] `parity:api` lists no missing member in these files.
