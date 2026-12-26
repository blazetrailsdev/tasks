---
title: "Port BasicFetch and Processor"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-server
packages: [sidekiq]
deps: [sidekiq-job-logger-and-exception-handling]
deps-rfc: []
est-loc: 550
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:35:40Z"
assignee: "sidekiq-fetch-and-processor"
blocked-by: null
closed-reason: null
---

## Context

`fetch.rb` (89 lines) and `processor.rb` (301). `Processor#process` nests `Thread.handle_interrupt` calls so that a forced shutdown never acknowledges an unfinished job. It relies on `ruby-compat-handle-interrupt-masks`.

## Acceptance criteria

- [ ] Both files are ported, with focused tests for success, failure and an invalid payload.
- [ ] A test force-stops a processor while its job awaits: the job is not acknowledged, and `BasicFetch#bulk_requeue` puts it back on its queue.
- [ ] A job with `profile` set raises the same missing-library error Ruby raises without the vernier gem.
- [ ] `parity:api` lists no missing member in these files.

## Notes

`processor_test.rb` requires the CLI, so the upstream tests are ported in
`sidekiq-processor-and-middleware-tests`.
