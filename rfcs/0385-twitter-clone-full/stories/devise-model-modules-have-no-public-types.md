---
title: "devise-model-modules-have-no-public-types"
status: in-progress
updated: 2026-12-30
rfc: "0385-twitter-clone-full"
cluster: null
packages:
  - "devise"
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: trails#12045
claim: "2026-12-30T00:41:17Z"
assignee: "devise-model-modules-have-no-public-types"
blocked-by: null
closed-reason: null
---

## Context

An application model calling `this.devise(...)` does not type-check:
`Property 'devise' does not exist on type 'typeof User'`. Nothing public
augments `ActiveRecord::Base` with `Devise::Models#devise`
(`packages/devise/lib/models.ts:87`, extended onto Base by
`packages/devise/lib/orm/active-record.ts`), and the members the modules add
(`skipConfirmationBang`, `confirm`, `lockAccessBang`, `sendResetPasswordInstructions`,
`isAccessLocked`, `findForDatabaseAuthentication`, ...) have no public types.
Devise's own test app gets them from a test-only `DeviseModel` interface
(`packages/devise/test/orm/active-record.ts`) plus `declare static` lines in
`packages/devise/test/trails-app/app/active-record/user.ts`.

`examples/twitter-clone/app/models/user.ts` declares `devise`,
`skipConfirmationBang` and `lockAccessBang` by hand.

## Acceptance criteria

- Importing `@blazetrails/devise/orm/active-record` types `Base.devise`.
- The model modules' instance and class members are exported as public
  interfaces an application model can merge (as `Included<>` / `Extended<>`
  do elsewhere), and the test app uses them instead of its private
  `DeviseModel`.
- In `examples/twitter-clone/app/models/user.ts`, the hand-written
  `declare static devise` line is removed (typed by the first criterion), and
  the instance `declare` lines are replaced by an interface merge naming the
  exported module interfaces (`interface User extends Devise.Models.Confirmable,
Devise.Models.Lockable {}`). `model-type-plugin-registers-gem-class-macros`
  removes that merge.
