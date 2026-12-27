---
title: "Readiness resolves associations, columns, route helpers and local variables"
status: in-progress
updated: 2026-12-27
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11913
claim: "2026-12-27T00:38:40Z"
assignee: "app-migration-port-order-planner"
blocked-by: null
closed-reason: null
---

## Context

`trails-parity --readiness` (trails#11894) lists calls it cannot resolve. On Campfire
(`vendor/campfire/v1.5.13`) that is 329 calls in models and 296 in controllers on an
unresolved receiver, with 91 and 88 more to an unknown method. An unported API called only
that way is not in the unported list.

`returned` in `packages/app-parity/lib/readiness.ts` follows a chain only where the call
gives a relation, a record or one of the objects in `RETURNS`. `extract-rails-calls.rb`
emits a local or instance variable as `{ code }`, with no type. The most frequent
unresolved receivers in Campfire's models are associations (`message.room`,
`room.memberships`, `message.creator`), and most unknown methods are columns.

## Acceptance criteria

- [ ] An association call resolves to its model or a relation of it, from the `has_many`,
      `belongs_to` and `has_one` macros, `class_name` included.
- [ ] The columns of `db/schema.rb`, and the methods an `enum` or attribute defines, are
      known names on the model.
- [ ] Route helpers named in `config/routes.rb` are known names.
- [ ] A local or instance variable assigned once in a method, from a call whose type is
      known, takes that type.
- [ ] `Rails.logger`, `Rails.env`, `Rails.root` and `Rails.cache` resolve.
- [ ] The unresolved and unknown counts on Campfire fall in every level, and the PR states
      them before and after.
