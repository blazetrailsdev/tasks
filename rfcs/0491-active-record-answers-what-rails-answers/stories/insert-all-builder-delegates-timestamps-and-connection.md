---
title: "InsertAll::Builder delegates its timestamp readers and has connection"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: records-and-queries
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

Rails' `InsertAll::Builder` delegates `skip_duplicates?`, `update_duplicates?`, `keys`,
`keys_including_timestamps`, `record_timestamps?` and `primary_keys` to `insert_all`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/insert_all.rb:228`), and has private
readers `connection` and `insert_all` (`:301`).

`Builder` in `packages/activerecord/lib/insert-all.ts` (`:422`) has the first three and
`primaryKeys`, but not `keysIncludingTimestamps`, `recordTimestamps` or `connection`. Its bodies
reach through instead: `this._insertAll.keysIncludingTimestamps()` (`:435`, `:513`) and
`this._insertAll.recordTimestamps()` (`:545`). `parity:api` does not report it, because
`InsertAll` in the same file has those names.

## Acceptance criteria

- [ ] `Builder` has `keysIncludingTimestamps`, `recordTimestamps` and `connection`, as Rails does.
- [ ] Its bodies call its own delegates wherever the Ruby body does.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`Builder` still has none of the three members. `insert-all-builder-delegates-timestamp-readers` in 0296-activerecord is the same work without `connection`. It is closed.
