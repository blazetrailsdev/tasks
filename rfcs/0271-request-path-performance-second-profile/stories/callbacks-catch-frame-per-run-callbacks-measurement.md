---
title: "callbacks-catch-frame-per-run-callbacks-measurement"
status: blocked
updated: 2026-12-04
rfc: "0271-request-path-performance-second-profile"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11089
claim: "2026-12-04T13:27:04Z"
assignee: "callbacks-catch-frame-per-run-callbacks-measurement"
blocked-by: "needs the RFC 0271 load rig (challenge checkout, k6, sudo systemd-run) for per-request bytes/time; code is in trails#11089"
closed-reason: null
---

## Context

`callbacks-terminator-catch-without-context-copy` asks that a synchronous
`before` callback's `catch(:abort)` (`defaultTerminator`,
`packages/activesupport/lib/callbacks.ts:925-943`; Rails
`activesupport/lib/active_support/callbacks.rb:664-676`) skip `AsyncLocalStorage#run`.
`rbCatchObj` (`packages/ruby-compat/lib/kernel-catch.ts`) must enter the frame
before the block runs, because an async block's continuations capture the
context at its first `await`. The terminator only learns that the block is
async after it has returned.

Two designs were considered:

- **Run synchronously, then catch the uncaught throw.** On the async arm,
  rescue `UncaughtThrowError` with a matching tag. Rejected: a `rescue
StandardError` inside the callback would swallow the throw, and an outer
  `:abort` catch would be hit instead. Neither matches Ruby.
- **One frame per `runCallbacks`, holding a mutable top-of-stack.** The
  terminator pushes and pops on it, and `rbThrowObj` starts its search from
  the frame's top. Sibling chains stay isolated because each has its own
  frame, and a chain's `before` callbacks run one after another. It saves
  `n - 1` runs for a chain with `n` `before` callbacks. It adds a run to a
  chain that has none, unless the frame is opened only when the chain has a
  `before` callback. It needs a new exported catch variant in `kernel-catch.ts`
  (`@noRailsEquivalent` + `@perf`).

## Acceptance criteria

- [x] Concurrent sibling chains do not see each other's tags, and an
      await-then-`throw :abort` callback still halts. Tests in
      `packages/activesupport/test` cover both (trails#11089).
- [ ] Count the framed `before` callbacks (sequences of two or more, the only
      ones `kernelCatchFrame` opens) in one conduit feed request, by in-process
      instrumentation on the agent host, with no load rig. Multiply by the
      trails#11089 microbenchmark (about 1.2 KB and 1.1 µs per `before`
      callback after the first) and record bytes and time per request.
- [ ] If that saves at least the 12.5 KB/request the parent story cites, keep
      the frame and close `callbacks-terminator-catch-without-context-copy` as
      superseded by trails#11089. If it doesn't, delete `kernelCatchFrame` /
      `kernelCatchFramed` (their `@perf` tags say so) and close that story
      `FALSIFIED:` with the measurement.
