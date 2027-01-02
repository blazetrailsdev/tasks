---
title: "sanitizeSqlForAssignment takes a ruby-compat Hash"
status: ready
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

`sanitizeSqlForAssignment` tests `isPlainHash(assignments)` (`packages/activerecord/lib/sanitization.ts:103`), so a ruby-compat `Hash` falls to the last arm. `Topic.sanitizeSqlForAssignment({ title: "a" })` gives `"title" = 'a'`, and the equal `Hash` comes back as the `Hash` itself. Found in review of trails#12200, which made `updateAll`, `updateColumns`, `where` and named binds take a `Hash`.

Rails has one `when Hash` arm (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/sanitization.rb:68-74`), which calls `sanitize_sql_hash_for_assignment` (`sanitization.rb:107-115`).

The converged shape: the `Hash` arm of `sanitizeSqlForAssignment` takes a `Map` too, and `sanitizeSqlHashForAssignment` reads its entries, a Symbol key by its name.

## Acceptance criteria

- [ ] `sanitizeSqlForAssignment` of a `Hash`, with Symbol keys and with String keys, answers the SQL the equal plain object gives
- [ ] Its parameter type accepts both, without a cast
- [ ] A test covers both and fails before the change
