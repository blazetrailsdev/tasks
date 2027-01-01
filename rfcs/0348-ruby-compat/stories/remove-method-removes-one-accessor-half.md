---
title: "remove-method-removes-one-accessor-half"
status: draft
updated: 2027-01-01
rfc: "0348-ruby-compat"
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

Ruby's `remove_method` removes only the method entry it is given (`vendor/ruby/v3.3.11/vm_method.c:1670`), and
`x` and `x=` are two entries. `rbModRemoveMethod` (`packages/ruby-compat/lib/object.ts:1599`) deletes the whole JS
accessor, then restores the one that `_ownHalves` saved (`packages/ruby-compat/lib/method-cache.ts:686`). That
saved copy is the first module's, and a later `include` does not update it.

Found in the review of trails#12173, and checked in Ruby 3.3. `A` and `B` are modules that each define `title` and
`title=`. Each cell is `title`, then `@title`, after assigning `"x"`:

| Sequence on class K                                       | Ruby          | trails           |
| --------------------------------------------------------- | ------------- | ---------------- |
| `include A; attr_reader; include B; remove_method :title` | `"B"`, `"Bx"` | `"A"`, `"Ax"`    |
| `attr_reader; include B; remove_method :title`            | `"B"`, `"Bx"` | no accessor left |
| `include A; attr_accessor; remove_method :title`          | `"A"`, `"x"`  | `"A"`, `"Ax"`    |

Before trails#12173 all three left no accessor. No caller outside `ruby-compat` is known to remove an accessor
this way.

## Acceptance criteria

- [ ] Each row above gives Ruby's result, with a test in `packages/ruby-compat/test/object.trails.test.ts` that
      fails on the code before the fix.
- [ ] `rbModRemoveMethod(K, "title")` leaves K's own writer, and `rbModRemoveMethod(K, "title=")` removes only
      the writer.
- [ ] `methodOwner` names the module that each half then comes from.
- [ ] The existing `rbModRemoveMethod` tests, on reopenable modules included, pass unchanged.
