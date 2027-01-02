---
title: "DatabaseTasks.registerTask replaces an equal Regexp pattern, as Ruby's Hash does"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: schema-and-migrations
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

Rails `DatabaseTasks.register_task` stores tasks in a Hash keyed by the pattern
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/tasks/database_tasks.rb:73-76`).
`Regexp#hash` / `eql?` compare by source and options, so registering `/sqlite/`
again replaces the built-in `/sqlite/` entry.

trails keys a JS `Map` by RegExp identity
(`packages/activerecord/lib/tasks/database-tasks.ts:112-117`), so a second
`/sqlite/` (as `packages/browser-runtime/lib/main.ts` registers for
`ImageDatabaseTasks`, trails#11047) appends a new entry. `classForAdapter` still
picks the last match through its reverse scan, so this works, but the table
grows and diverges from Rails.

## Acceptance criteria

- [ ] `registerTask` replaces an existing entry whose pattern is equal by
      Ruby `Regexp#eql?` (same `source` and `flags`), or by string equality
      for a String pattern, keeping the original insertion position as Ruby's
      Hash does.
- [ ] A test registers `/sqlite/` twice and asserts that only one entry
      exists and that it resolves to the second task.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

Registering `/sqlite/` twice takes the table from 4 entries to 6.
