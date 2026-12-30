---
title: "devise-type-test-skips-accessors"
status: draft
updated: 2026-12-30
rfc: "0309-devise"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/devise/dx-tests/models.test-d.ts:96-122` ("types every instance method of each
module") compares each `Devise.Models.<Module>` interface with its module class through
`Included<M>`. That type is `CallableMethods<M>` (`packages/ruby-compat/lib/include.ts:1038-1048`),
which drops every key whose value is not a function, so no accessor is compared. An interface
that mistypes or omits one still passes. The accessors it misses:

- `packages/devise/lib/models/database-authenticatable.ts:78`, `:82`, `:102`:
  `currentPassword`, `passwordConfirmation`, `password`
  (`vendor/devise/v5.0.4/lib/devise/models/database_authenticatable.rb`, `attr_reader` and
  `attr_accessor` in `included`, and `password=`)
- `packages/devise/lib/models/rememberable.ts:88`: `rememberMe`
  (`vendor/devise/v5.0.4/lib/devise/models/rememberable.rb`)
- `packages/devise/lib/models/timeoutable.ts:24`: `timeoutIn`
  (`vendor/devise/v5.0.4/lib/devise/models/timeoutable.rb`)

trails#12061 fixed the same gap in `packages/devise-two-factor/dx-tests/models.test-d.ts` ("types
every accessor of each module"). trails#12059 adds type tests for `devise-invitable` and
`devise-security` with the same `Included<M>` comparison.

## Acceptance criteria

- [ ] The devise type test compares the accessors of every module class with its interface, and
      fails when an interface omits or mistypes one.
- [ ] The type tests of `devise-invitable` and `devise-security` do the same, if they are on `main`
      without it.
- [ ] Any difference the comparison finds is fixed in the interface or the class.
