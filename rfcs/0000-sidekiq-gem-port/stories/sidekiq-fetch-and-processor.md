---
title: "Port BasicFetch and Processor"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-server
packages: [sidekiq]
deps: [sidekiq-job-retry]
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`fetch.rb` (89 lines) and `processor.rb` (301). `Processor#process` nests `Thread.handle_interrupt` calls so that a forced shutdown never acknowledges an unfinished job. It relies on `ruby-compat-handle-interrupt-masks`.

## Acceptance criteria

- [ ] Both files are ported.
- [ ] `fetch_test.rb` (4) and `processor_test.rb` (21) are ported under their Ruby names and pass.
- [ ] A test force-stops a processor while its job awaits: the job is not acknowledged and is put back on its queue.
- [ ] A job with `profile` set raises the same missing-library error Ruby raises without the vernier gem.
- [ ] `parity:api` lists no missing member in these files.
