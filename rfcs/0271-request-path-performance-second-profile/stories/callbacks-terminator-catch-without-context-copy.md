---
title: "The callbacks terminator's catch(:abort) stops copying the async context per callback"
status: done
updated: 2026-12-06
rfc: "0271-request-path-performance-second-profile"
cluster: framework
packages: [ruby-compat, activesupport]
deps:
  - callbacks-catch-frame-per-run-callbacks-measurement
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11177
claim: "2026-12-06T00:57:27Z"
assignee: "callbacks-catch-frame-per-run-callbacks-measurement"
blocked-by: null
closed-reason: null
---

## Context

`CallbackChain#default_terminator`
(`vendor/rails/v8.0.5.2/activesupport/lib/active_support/callbacks.rb:664-676`)
wraps each `before` callback in `catch(:abort)`. trails ports that in
`defaultTerminator` (`packages/activesupport/lib/callbacks.ts:925-943`) with
`kernelCatch`, because the callback may return a promise.

`rbCatchObj` (`packages/ruby-compat/lib/kernel-catch.ts:159`) pushes its tag
with `AsyncLocalStorage#run`, and Node's `AsyncContextFrame` is a `Map` that is
copied on every `run`. `kernelCatchSync` (`:203`, trails#10093) avoids that for
a caller that knows its block is synchronous; the terminator does not know.

On the 2026-12-02 profile (trails `f8fb864232`): the `Map` copies under
`kernelCatch` are 12.5 KB per request, 4% of all bytes, from the executor's
`run` and `complete` callbacks and `process_action`'s. `AsyncContextFrame`
construction under `rbCatchObj` is 0.38% of busy CPU by self time.

## Acceptance criteria

- [ ] A `before` callback that returns synchronously runs its `catch(:abort)`
      with no `AsyncLocalStorage#run`.
- [ ] A callback that awaits and then calls `throw :abort` still halts the
      chain, and a test in `packages/activesupport/test` covers it.
- [ ] Two callback chains running concurrently in sibling promises do not see
      each other's tags.
- [ ] The PR states bytes allocated per `runCallbacks` call for a chain of
      three synchronous `before` callbacks, before and after.

## Notes

2026-12-05: `kernelCatchSettling` was dropped from trails#11056 (no correct
design skips the per-callback frame), and trails#11089 landed one frame per
`before` sequence instead. This story has no work of its own: it closes when
`callbacks-catch-frame-per-run-callbacks-measurement` decides keep (superseded
by trails#11089) or falsify.

An async function's continuations capture the async context at its first
`await`, which is inside the block, so the frame cannot be entered lazily after
the block returns a promise. Options to measure: one frame per `runCallbacks`
holding a mutable tag stack, or one per request. If neither keeps sibling
isolation, close this story `FALSIFIED:` with the measurement.
