---
title: "insert-all-leaves-an-earlier-rows-load-unhandled-when-a-later-value-raises"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12200
claim: "2027-01-02T05:41:07Z"
assignee: "insert-all-leaves-an-earlier-rows-load-unhandled-when-a-later-value-raises"
blocked-by: null
closed-reason: null
---

## Context

`InsertAll::Builder#valuesList` (`packages/activerecord/lib/insert-all.ts:524-545`) starts an async cast for each value inside `mapKeyWithValue`'s block, and attaches handlers only afterwards, with `Promise.all`. `mapKeyWithValue` (`packages/activerecord/lib/insert-all.ts:212-224`) can raise before it returns: a later value's `cast` or `serialize` raises synchronously, or `verifyAttributes` rejects a later row. A load already started for an earlier row then has no handler. If it rejects, Node reports an unhandled rejection, which ends the process by default.

Reproduced in review of trails#12200 with `insertAllBang` of two rows, where row 1's cast rejects and row 2's cast throws: the call raises row 2's error, and one `unhandledRejection` fires for row 1. It takes two bad values in one call.

Rails casts each value in turn and raises the first error only (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/insert_all.rb:238-252`, `values_list`).

## Acceptance criteria

- [ ] `insertAllBang` of two rows, where row 1's async cast rejects and row 2's cast raises synchronously, raises one error and fires no `unhandledRejection`
- [ ] The same holds when row 2 fails `verifyAttributes`
- [ ] The error raised is row 1's, the first in Rails' order, or the story records why it cannot be
- [ ] Rows whose casts are all synchronous still build without an extra await per row
- [ ] A test in `packages/activerecord/test/cases/insert-all.trails.test.ts` fails before the change
