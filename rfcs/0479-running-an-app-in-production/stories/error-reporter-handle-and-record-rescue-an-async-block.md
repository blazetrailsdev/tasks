---
title: "ErrorReporter#handle and #record wait for the report of an async block's error"
status: in-progress
updated: 2027-01-02
rfc: "0479-running-an-app-in-production"
cluster: errors-and-logs
packages: ["activesupport"]
deps: ["error-reporter-report-awaits-an-async-subscriber"]
deps-rfc: []
est-loc: 100
priority: null
pr: trails#12221
claim: "2027-01-02T16:34:20Z"
assignee: "activesupport-parallelization-methods-are-ported-or-skipped"
blocked-by: null
closed-reason: null
---

## Context

Follows `error-reporter-report-awaits-an-async-subscriber` and assumes its
shape: `report` answers `null | Promise<null>`.

`ErrorReporter#handle`
(`vendor/rails/v8.0.5.2/activesupport/lib/active_support/error_reporter.rb:78-84`)
yields, rescues the listed error classes, reports with `handled: true` and
answers the fallback. `#record` (`:114-120`) does the same with
`handled: false` and re-raises.

trails' port is `try { return fn(); } catch …`
(`packages/activesupport/lib/error-reporter.ts:69-105`). A block that returns
a rejected promise leaves the `try` before it rejects, so
`Trails.error.handle(async () => { … })` reports nothing and the rejection
reaches the caller. Most trails blocks are async, so an app that wraps an `await` in `handle`
gets the silent arm.

No story covers this: `grep -rl 'handle' rfcs/*/stories | xargs grep -li
'errorReporter\|error_reporter'` finds only the closed
`error-reporter-port-diverges-from-error-reporter-rb`, which ported the
synchronous body.

## Acceptance criteria

- [ ] `handle(fn)` whose `fn` answers a thenable answers a promise: it
      resolves to the block's value, or, when the block rejects with a
      rescued class, awaits `report(error, { handled: true, … })` and
      resolves to the fallback (`fallback.call` when given, else `null`).
      A rejection with a class that is not rescued propagates.
- [ ] `record(fn)` is the same with `handled: false`, and re-raises after the
      report has been awaited.
- [ ] A synchronous block behaves exactly as today, except that the value
      answered after a rescue is what `report` answered folded in: a promise
      of the fallback when a subscriber was async.
- [ ] The overloads type the result: `T | null` for a sync block,
      `Promise<Awaited<T> | null>` for an async one.
- [ ] `UnexpectedError`'s exclusion from the default rescue still holds on the
      async arm.
- [ ] Rails' tests in `packages/activesupport/test/error-reporter.test.ts`
      pass unchanged; a `.trails.test.ts` covers the async arms of both
      methods, each with a sync and an async subscriber.
- [ ] `pnpm parity:api:arms:throws` is green, with any added arm receipted.

## Verification

```sh
pnpm vitest run packages/activesupport/test/error-reporter
pnpm parity:changed
```

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Partly done: `handle` and `record` now rescue a block that rejects, and answer or re-raise as Rails does (`packages/activesupport/lib/error-reporter.ts`).

Left: both drop what `report` answers. Ran with a subscriber that takes 20 ms: `await handle(…)` resolved before the subscriber had finished. The criteria about awaiting `report`, the overload types and the async tests still apply.
