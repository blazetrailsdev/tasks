---
title: "Port JobLogger and exception handling"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-server
packages: [sidekiq]
deps: [sidekiq-job-retry]
deps-rfc: []
est-loc: 350
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:35:50Z"
assignee: "sidekiq-job-logger-and-exception-handling"
blocked-by: null
closed-reason: null
---

## Context

`job_logger.rb` (59 lines), which rescues `JobRetry::Skip`, and the error-handler paths in `config.rb`.

## Acceptance criteria

- [ ] The file is ported.
- [ ] `job_logger_test.rb` (9) and `exception_handler_test.rb` (4) are ported under their Ruby names and pass.
- [ ] `parity:api` lists no missing member in these files.
