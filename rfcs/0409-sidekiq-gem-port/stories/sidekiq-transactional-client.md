---
title: "Port TransactionAwareClient"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-core
packages: [sidekiq]
deps: [sidekiq-job]
deps-rfc: []
est-loc: 100
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:36:37Z"
assignee: "sidekiq-transactional-client"
blocked-by: null
closed-reason: null
---

## Context

`transaction_aware_client.rb` (59 lines). It uses `ActiveRecord.after_all_transactions_commit`, which `@blazetrails/activerecord` has. The older arm needs the after_commit_everywhere gem and applies only to ActiveRecord before 7.2.

## Acceptance criteria

- [ ] The file is ported; the pre-7.2 arm is a `PERMANENT` receipt, not a new package.
- [ ] `parity:api` lists no missing member in these files.

## Notes

The upstream tests for this code need the API or Active Job, so they are ported in `sidekiq-job-tests`.
