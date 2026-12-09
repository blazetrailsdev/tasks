---
title: "devise-model-module-initialize-bodies"
status: in-progress
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11287
claim: "2026-12-09T04:08:02Z"
assignee: "devise-model-module-initialize-bodies"
blocked-by: null
closed-reason: null
---

## Context

`Devise::Models::Confirmable#initialize`
(`vendor/devise/v5.0.4/lib/devise/models/confirmable.rb:61-68`) sets
`@bypass_confirmation_postpone`, `@skip_reconfirmation_in_callback`,
`@reconfirmation_required` and `@skip_confirmation_notification` to `false`,
`@raw_confirmation_token` to `nil`, then calls `super`.
`Devise::Models::DatabaseAuthenticatable#initialize`
(`vendor/devise/v5.0.4/lib/devise/models/database_authenticatable.rb:42-46`)
sets `@skip_email_changed_notification` and
`@skip_password_change_notification` to `false`, then calls `super`.

The ports in `packages/devise/lib/models/confirmable.ts` and
`packages/devise/lib/models/database-authenticatable.ts` omit both bodies:
the ivars are `declare`d fields that read `undefined`, which every reader
treats as Ruby's `nil` / `false`. `pnpm parity:api --package devise` therefore
shows `models/confirmable.rb` at 29/30 and
`models/database_authenticatable.rb` at 21/22, the one miss in each being
`initialize`.

Both modules are included by an open set of application models (through
`devise :confirmable`), so the body cannot be inlined into a framework
constructor in this package; root `CLAUDE.md` § "A module's `initialize` is
inlined into the constructor (`@inlinedFrom`)" gives the guarded form
(`if (isModuleIncluded(new.target, Mod))` in the nearest constructor), and the
nearest constructor here is `ActiveRecord::Base`'s, in another package.

## Acceptance criteria

- The two `initialize` bodies are ported in the shape the root `CLAUDE.md`
  section prescribes for an open-set module, or the operator rules them
  permanently omitted and the rows are recorded as such.
- `pnpm parity:api --package devise` shows both files at 100%.
- `packages/devise/test/models/confirmable.test.ts` and
  `database-authenticatable.test.ts` still pass.
