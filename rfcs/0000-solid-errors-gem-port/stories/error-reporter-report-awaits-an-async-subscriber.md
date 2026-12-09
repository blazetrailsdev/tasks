---
title: "ErrorReporter#report owns the promise an async subscriber answers"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-reporter
packages: ["activesupport"]
deps: []
deps-rfc: []
est-loc: 320
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §2 and open question 1. This story implements the recommended option; if
the operator rules otherwise, rewrite it before claiming.

`ActiveSupport::ErrorReporter#report`
(`vendor/rails/v8.0.5.2/activesupport/lib/active_support/error_reporter.rb:216-249`)
calls each subscriber's `report` inside a `begin` / `rescue`, logs a
subscriber's own failure through `logger.fatal` or re-raises it, then marks
the error and its causes as reported. trails' port
(`packages/activesupport/lib/error-reporter.ts:156-210`) is the same body and
is synchronous throughout: the `ErrorSubscriber` interface types `report` as
returning `void` (`:12-22`), the loop ignores what a subscriber returns
(`:181-184`), and the method answers `null`.

A subscriber that writes to a database answers a promise.
`SolidErrors::Subscriber#report`
(`vendor/solid_errors/v0.9.1/lib/solid_errors/subscriber.rb:24-48`) is three
queries. Today that promise is dropped: nothing awaits it, a rejection skips
the `logger.fatal` arm, and the caller cannot wait for the write. trailmap's
Sentry subscriber has the same shape.

## Acceptance criteria

- [ ] `ErrorSubscriber#report` is typed to answer `void | Promise<void>`.
- [ ] `ErrorReporter#report` answers `null` when no subscriber answered a
      thenable, and a `Promise<null>` when at least one did. Subscribers are
      still called in order; an async one is awaited before the next is
      called, as Ruby finishes each before starting the next.
- [ ] A rejection from an async subscriber takes the same arm as a throw from
      a synchronous one: `logger.fatal` with Rails' message when a logger is
      set, re-raised (the returned promise rejects) when not.
- [ ] The error and its `cause` chain are marked reported only after every
      subscriber has settled, on both paths. A second `report` of the same
      error while the first is pending is still suppressed; say in the PR
      body how.
- [ ] The severity check and the context merge still run synchronously,
      before any subscriber is called, so an invalid severity throws and is
      not a rejection.
- [ ] `unexpected` returns what `report` returns.
- [ ] The method body stays one Rails method. Any arm the async path adds is
      receipted (`@inventedArm`) and `pnpm parity:api:arms:throws` is green.
- [ ] `packages/activesupport/test/error-reporter.test.ts` keeps every Rails
      test passing unchanged, and a `.trails.test.ts` covers: an async
      subscriber is awaited; a rejecting async subscriber is logged with a
      logger and rejects without one; order is kept across a mix of sync and
      async subscribers; a reporter with only sync subscribers still answers
      `null`, not a promise.
- [ ] `pnpm parity:promises` is at or below the `activesupport` marks.
- [ ] `packages/website/docs/guides/error-reporting.md` says a subscriber may
      be async and that `report` is then awaited.

## Definition of done

Attaching `.catch(() => {})` to the subscriber's promise, or `void`ing it,
does not close this story.

## Verification

```sh
pnpm vitest run packages/activesupport/test/error-reporter
pnpm parity:promises
pnpm parity:changed
```
