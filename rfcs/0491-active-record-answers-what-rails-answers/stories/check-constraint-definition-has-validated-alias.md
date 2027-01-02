---
title: "CheckConstraintDefinition has the validated? alias"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: schema-and-migrations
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

Rails gives `CheckConstraintDefinition` an `alias validated? validate?`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/schema_definitions.rb:184-187`),
as it does `ForeignKeyDefinition` (`:159`).

`packages/activerecord/lib/connection-adapters/abstract/schema-definitions.ts` has
`isValidated` on `ForeignKeyDefinition` only (`:191`). `CheckConstraintDefinition` has
`isValidate` (`:250`) and no `isValidated`. `parity:api` does not report it, because it
keeps one row per file, seat and name.

## Acceptance criteria

- [ ] `CheckConstraintDefinition` has `isValidated`, answering as `isValidate` does, in the
      shape `ForeignKeyDefinition` uses.
- [ ] A test covers it with `validate: false` and with the option absent.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`CheckConstraintDefinition` has `isValidate` and no `isValidated`.
