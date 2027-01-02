---
title: "insert-all-raises-the-first-rows-error-when-two-loads-reject"
status: draft
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 25
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`InsertAll::Builder#valuesList` starts every row's async cast and serialize at once and awaits them with `Promise.all` (`packages/activerecord/lib/insert-all.ts`, `valuesList`). When two rows' loads both reject, the one that settles first is raised: a first row that rejects after 60 ms and a second after 5 ms raise the second row's error. A later row that raises synchronously is already handled (trails#12200): the earlier row's error wins.

Rails casts the values in row order and raises the first error (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/insert_all.rb:238-252`, `values_list`).

## Acceptance criteria

- [ ] When several rows' loads reject, `insertAllBang` raises the error of the first such row, whichever settles first
- [ ] No other rejection goes unhandled, and the loads still run concurrently
- [ ] `pnpm parity:promises` stays green
- [ ] A test in `packages/activerecord/test/cases/insert-all.trails.test.ts` fails before the change
