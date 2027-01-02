---
title: "readonlyBang on a record answers true"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: records-and-queries
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

Rails' `readonly!` is `@readonly = true`, so it answers `true`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/core.rb:767-769`). trails' `readonlyBang`
(`packages/activerecord/lib/core.ts:391-394`) sets the flag and returns the record, and its two
signatures say so: `readonlyBang(): this` in `core.ts:79` and in the `Base` interface
(`packages/activerecord/lib/base.ts`). Found in review of trails#12007.

This is the record's `readonly!`, not `Relation#readonly!`, which does return the relation.

## Acceptance criteria

- [ ] `readonlyBang` on a record answers `true`, and both signatures say so.
- [ ] No caller under `packages/` or `examples/` uses the returned record.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

It still answers the record.
