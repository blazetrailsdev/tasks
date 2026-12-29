---
title: "module-case-equality-does-not-dispatch-to-is-a-override"
status: draft
updated: 2026-12-29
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

Ruby has two tests that `rbObjIsKindOf` (`packages/ruby-compat/lib/include.ts:604`) answers as one:

- `klass === obj` is `Module#===`, which calls `rb_obj_is_kind_of` in C (`vendor/ruby/v3.3.11/object.c:1771`) and never dispatches to the receiver's `is_a?`.
- `obj.is_a?(klass)` is a send, so `ActiveSupport::Duration#is_a?` (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/duration.rb:330`) overrides it.

`rbObjIsKindOf` consults the class's `Symbol.hasInstance` hook, which `packages/activesupport/lib/duration.ts:828` registers on `rbCNumeric`. Checked on Ruby: `Numeric === 0.seconds` is `false` and `0.seconds.is_a?(Numeric)` is `true`; trails answers `true` for both.

One effect: `queryCastAttribute` (`packages/activerecord/lib/attribute-methods/query.ts`) ports `Numeric === value` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/query.rb:69`) with it. On an attribute with no type, a Duration takes the `to_i` arm, where Rails goes on to `value.match?` and raises `NoMethodError`. `Numeric === other` in `duration.rb:34,101,261,290,303` and `when Numeric` in `clusivity.rb:43` are ported with it too. Found in review of trails#12013.

`module-case-equality-honours-hasinstance-primitives-and-object` (closed) is about primitives, not this. `column-serializer.ts` ports `object_class === object` and its tests' `HashObject` double relies on the hook, so check that call site when separating the two.

## Acceptance criteria

- [ ] A port of `klass === obj` answers `false` for `Numeric === 0.seconds`, and a port of `obj.is_a?(klass)` still answers `true`
- [ ] The `===` / `when` ports of `Numeric` named above use the first, and `is_a?` / `kind_of?` ports keep the second
- [ ] A trails test covers both for a Duration and fails on the current code
