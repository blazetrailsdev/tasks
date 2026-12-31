---
title: "toBeEmpty passes on any relation, because isEmpty answers a promise"
status: in-progress
updated: 2026-12-30
rfc: "0470-app-testing"
cluster: null
packages: ["vitest-matchers"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12094
claim: "2026-12-30T23:48:32Z"
assignee: "to-be-empty-passes-on-an-async-is-empty"
blocked-by: null
closed-reason: null
---

## Context

`toBeEmpty` (`packages/vitest-matchers/lib/index.ts:93`) returns `pass && isEmpty(received)`. ruby-compat's `isEmpty` (`packages/ruby-compat/lib/ruby-empty.ts`) calls the receiver's own `isEmpty()`, which is async on a `Relation` and a `CollectionProxy` (`packages/activerecord/lib/associations/collection-proxy.ts:232`). The returned promise is truthy, so the matcher passes whatever the answer is.

Reproduced: `class R { async isEmpty() { return false; } }` then `expect(new R()).toBeEmpty()` passes.

Minitest's `assert_empty` sends `empty?` and asserts on the value. For an association that is `CollectionAssociation#empty?` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/associations/collection_association.rb:236-242`), which queries `scope.exists?` and leaves the association unloaded. With no working matcher, ports read records instead, and a plain `.toArray()` loads the target: `examples/chat/test/controllers/users/profiles-controller.test.ts:356` has to go through `.scope()` for this reason.

## Acceptance criteria

- `expect(receiver).toBeEmpty()` can no longer pass on an unresolved promise: it awaits an async `isEmpty`, or fails with a message saying so.
- `.not.toBeEmpty()` behaves the same way.
- Existing `toBeEmpty()` calls on relations and associations are checked, and any that passed vacuously are fixed.
- `profiles-controller.test.ts:356` asserts on `pushSubscriptions` itself, as `vendor/campfire/v1.5.13/test/controllers/users/profiles_controller_test.rb:186` does.
