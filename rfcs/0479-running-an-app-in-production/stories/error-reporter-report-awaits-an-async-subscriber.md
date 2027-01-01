---
title: "ErrorReporter#report owns the promise an async subscriber answers"
status: blocked
updated: 2026-12-13
rfc: "0479-running-an-app-in-production"
cluster: errors-and-logs
packages: ["activesupport"]
deps: []
deps-rfc: []
est-loc: 320
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Operator decision: the body offers (a) report answers null | Promise<null>, (b) sync reporter + Thread, (c) always async, and no ruling is recorded in trails CLAUDE.md or the tasks repo. The T | Promise<T> ruling (2026-11-22) covers async initialize only. Code gap is still live (packages/activesupport/lib/error-reporter.ts drops what a subscriber returns). Ready as written if (a) is ruled."
closed-reason: null
---

## Context

Found on 2026-12-09 while drafting a port of the third-party `solid_errors`
gem (tasks#418, closed unmerged). The finding does not depend on that gem.

This story implements one answer to an operator question: how an async
subscriber's promise is owned. The options are (a) `report` answers
`null | Promise<null>`, a promise only when a subscriber answered one, and
callers await it; (b) the reporter stays synchronous and a subscriber runs its
work on a ruby-compat `Thread`; (c) `report` is always async. The criteria
below are (a), the `T | Promise<T>` shape ratified for
`SQLite3::Statement.new`: it is the only option where a rejected write reaches
the reporter's own rescue and a caller can wait for the subscriber. If the
operator rules otherwise, rewrite this story before claiming.

`ActiveSupport::ErrorReporter#report`
(`vendor/rails/v8.0.5.2/activesupport/lib/active_support/error_reporter.rb:216-249`)
calls each subscriber's `report` inside a `begin` / `rescue`, logs a
subscriber's own failure through `logger.fatal` or re-raises it, then marks
the error and its causes as reported. trails' port
(`packages/activesupport/lib/error-reporter.ts:156-210`) is the same body and
is synchronous throughout: the `ErrorSubscriber` interface types `report` as
returning `void` (`:12-22`), the loop ignores what a subscriber returns
(`:181-184`), and the method answers `null`.

A subscriber that does I/O answers a promise: one that writes the error to a
database, or one that sends it to a tracker over HTTP, as trailmap's Sentry
initializer does (`trailmap-rails-reports-errors-to-bugsink`). Today that
promise is dropped: nothing awaits it, which the "Every promise has an owner"
rule in trails' `CLAUDE.md` forbids; a rejection skips the `logger.fatal` arm
(`error_reporter.rb:230-240`) and is an unhandled rejection; and the caller
cannot wait for the subscriber to finish.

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

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Ran with an async subscriber that rejects and a logger set. `report` answered `null`, `logger.fatal` was not called, and the rejection was unhandled.

The ruling this story was blocked on is below.

## Ruling 2026-12-30

The operator chose (a): `report` answers `null`, or a promise when a subscriber answered one. The acceptance criteria above are written for (a) and stand as they are.

## Ruling (operator, 2027-01-01)

Option (a): `report` answers `null`, or a `Promise<null>` when a subscriber answered a promise, and callers await it. The criteria above stand as written. Record the rule in trails' `CLAUDE.md`, because the `T | Promise<T>` ruling of 2026-11-22 covers only an async `initialize`.
