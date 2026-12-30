---
title: "Callers of ErrorReporter#report await it"
status: ready
updated: 2026-12-30
rfc: "0479-running-an-app-in-production"
cluster: errors-and-logs
packages: ["activesupport", "activerecord", "actionpack", "solid-queue"]
deps: ["error-reporter-report-awaits-an-async-subscriber"]
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Follows `error-reporter-report-awaits-an-async-subscriber` and assumes its
shape: `report` answers `null | Promise<null>`. If that story is rewritten
for another option, rewrite this one with it. Once `report` can answer a
promise, a call site that drops the result drops the subscriber's work.
Read from `main` on 2026-12-09
(`grep -rn 'rrorReporter()\?\.report(\|\.error\.report(' packages/*/lib`),
the framework call sites are:

- `packages/activesupport/lib/execution-wrapper.ts:135`, `:153`, `:161`
  (`ExecutionWrapper.wrap`,
  `vendor/rails/v8.0.5.2/activesupport/lib/active_support/execution_wrapper.rb:120-137`);
- `packages/actionpack/lib/action-dispatch/middleware/executor.ts:39`, `:57`
  (`vendor/rails/v8.0.5.2/actionpack/lib/action_dispatch/middleware/executor.rb:13-31`),
  the site that reports an unhandled request error;
- `packages/activerecord/lib/active-record.ts:149`,
  `associations/collection-association.ts:53` and `:525`,
  `connection-adapters/abstract/connection-pool.ts:785` and `:869`,
  `connection-adapters/postgresql/quoting.ts:198`;
- `packages/solid-queue/lib/engine.ts:61` and `recurring-task.ts:320`.

Also check `Deprecation`'s `:report` behaviour
(`packages/activesupport/lib/deprecation/behaviors.ts`) and ActiveJob's
`rescue_from` / execution path for a reporter call the grep's pattern misses.

## Acceptance criteria

- [ ] Each site above that sits in an async function awaits the call. For
      each one that sits in a synchronous function, the PR body says which
      rule of "Every promise has an owner" it takes: the caller becomes
      async up to the first caller that already is, or the promise is
      returned.
- [ ] `ExecutionWrapper.wrap` awaits the report before it re-raises, on both
      its sync and async arms.
- [ ] `ActionDispatch::Executor#call` awaits the report before it re-raises,
      so the subscriber has finished before the response is finalised.
- [ ] No call site gains a `void`, an empty `.catch`, or an `eslint-disable`.
- [ ] A test in actionpack proves the order: with an async subscriber
      registered, the subscriber has finished by the time the executor's
      rejection reaches the caller.
- [ ] `pnpm parity:promises` is at or below every touched package's marks,
      and `pnpm parity:api:calls` shows no new row.

## Notes

`@typescript-eslint/no-floating-promises` reports a dropped
`null | Promise<null>` only where the union is visible to the checker, so
run a full-tree `pnpm lint` after the dependency lands and treat every report
as a site this story owns.

## Verification

```sh
pnpm lint
pnpm parity:promises
pnpm vitest run packages/actionpack/test/action-dispatch/dispatch/executor
```

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Not re-listed: run the `grep` again when the story it depends on lands, since the line numbers above are from 2026-12-09.
