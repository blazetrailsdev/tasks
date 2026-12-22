---
title: "rbObjIsKindOf(x, Numeric) searches the ancestors once"
status: draft
updated: 2026-12-22
rfc: "0299-activesupport"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Every `rbObjIsKindOf(x, rbCNumeric)` that answers `false` walks `x`'s ancestors twice.
`rbObjIsKindOf` (`packages/ruby-compat/lib/include.ts:486`) searches them, then calls the class's own
`Symbol.hasInstance`. The one `packages/activesupport/lib/duration.ts` defines on `rbCNumeric` calls
`rbObjIsKindOf(other, this)` again before it asks whether `other` is a `Duration`. MRI's `rb_obj_is_kind_of`
(`vendor/ruby/v3.3.11/object.c`) searches once, and Rails puts the special case on the Duration itself
(`Duration#is_a?`, `vendor/rails/v8.1.4.1/activesupport/lib/active_support/duration.rb`).

It was found while profiling chat's `db:seed` for `chat-seed-under-ten-seconds`: that `hasInstance` took about
284 ms of a 14,100 ms profile. The fix was not tried, so the saving is unmeasured. On its own it does not meet
that story, whose profile is flat.

## Acceptance criteria

- A `false` answer from `rbObjIsKindOf(x, rbCNumeric)` searches the ancestors once.
- A `Duration` is still a `Numeric`, through `instanceof` and `rbObjIsKindOf`.
- The saving is measured with a plain Node benchmark, before and after.
