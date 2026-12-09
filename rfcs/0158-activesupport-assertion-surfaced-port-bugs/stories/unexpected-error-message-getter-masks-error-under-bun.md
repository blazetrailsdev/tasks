---
title: "UnexpectedError#message getter runs during super() under Bun and masks the wrapped error"
status: in-progress
updated: 2026-12-09
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#11306
claim: "2026-12-09T20:00:52Z"
assignee: "active-support-rb-remaining-singletons"
blocked-by: null
closed-reason: null
---

## Context

`UnexpectedError` (`packages/activesupport/lib/testing/assertions.ts:50-62`) defines `message` as a prototype getter that reads `this.error` (`:370-381`). Its constructor calls `super("Unexpected exception")` and only then sets `this.error = error`. Bun's `Error` constructor reads `this.message` while it builds the stack, so the getter runs with `this.error` undefined. It throws `TypeError: undefined is not an object (evaluating 'error.stack')` from `backtrace` (`:384-385`), or from `classNameOf` (`:303-304`). That TypeError replaces the test's real error.

This happened in the Bun lane on main @992ed0b2 (trails#11099): the real cause, TS7's `stdout._handle.fd`, was only found by instrumenting the test. Rails' `Minitest::UnexpectedError#message` (minitest `lib/minitest/test.rb`, the `UnexpectedError` class) runs on a fully constructed object.

## Acceptance criteria

- Under `bun --bun vitest`, a test that throws a non-Assertion error reports that error's class and message, not a TypeError from `UnexpectedError`.
- The getter's shape stays as Rails has it (`message` and `backtrace` read the wrapped error at call time). The fix is to make the read safe during construction, not to snapshot the message.
- Node behaviour is unchanged.
