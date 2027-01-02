---
title: "CommandRecorder#changeTable bulk arm returns the commands array"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: schema-and-migrations
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

`CommandRecorder#change_table` (`vendor/rails/v8.0.5.2/activerecord/lib/active_record/migration/command_recorder.rb:136-146`): the bulk arm ends with `@commands << [:change_table, [table_name], -> t { ... }]`, so it answers the `@commands` array. The port (`packages/activerecord/lib/migration/command-recorder.ts` `changeTable`) pushes onto `this._commands` and falls off the end, so it answers `undefined`. trails#10935 converged the non-bulk arm, which now returns the block's value.

## Acceptance criteria

- [ ] The bulk arm returns `this._commands` after the push, as Ruby's `Array#<<` answers its receiver. The return type widens to `Promise<T | MigrationCommand[] | undefined>`.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

The bulk arm still ends with the push.
