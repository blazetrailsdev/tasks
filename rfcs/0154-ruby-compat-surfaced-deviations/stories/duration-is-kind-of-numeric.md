---
title: "duration-is-kind-of-numeric"
status: closed
updated: 2026-12-10
rfc: "0154-ruby-compat-surfaced-deviations"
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
closed-reason: "FALSIFIED: Duration already registers a Symbol.hasInstance hook on rbCNumeric (packages/activesupport/lib/duration.ts:836); the reap guard reads it with instanceof, trails#11327."
---

## Context

`ActiveSupport::Duration#is_a?` (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/duration.rb:330-332`) answers `Duration === klass || value.is_a?(klass)`, so a Duration is a `Numeric`. Ruby code that guards with `x.is_a?(Numeric)` accepts it, for example connection_pool's `TimedStack#reap` (`vendor/connection_pool/v3.0.3/lib/connection_pool/timed_stack.rb`, `raise ArgumentError ... unless idle_seconds.is_a?(Numeric)`).

In trails:

- `Duration#isA` exists (`packages/activesupport/lib/duration.ts`), but CLAUDE.md "Ruby protocol methods with a different JS mechanism" says `is_a?` ports as a `Symbol.hasInstance` hook on the class tested against.
- `rbObjIsKindOf(Duration.seconds(30), rbCNumeric)` answers `false`.
- `packages/connection-pool/lib/timed-stack.ts` `reap` therefore raises `ArgumentError` for a Duration `idleSeconds`, where Ruby accepts it.

## Acceptance criteria

- `rbObjIsKindOf(duration, rbCNumeric)` and `duration instanceof` Numeric answer `true`. This is done through a hook on ruby-compat's Numeric class that activesupport registers; ruby-compat does not import activesupport.
- `TimedStack#reap({ idleSeconds: Duration.seconds(30) })` no longer raises, and `age > idleSeconds` compares by the Duration's seconds.
