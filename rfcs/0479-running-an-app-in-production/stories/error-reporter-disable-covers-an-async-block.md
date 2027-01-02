---
title: "ErrorReporter#disable silences a subscriber for the whole of an async block"
status: ready
updated: 2027-01-02
rfc: "0479-running-an-app-in-production"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#12195.

`ErrorReporter#disable` silences a subscriber for the whole block
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/error_reporter.rb`,
`disable`: push onto `ActiveSupport::IsolatedExecutionState[self]`, then
`begin; yield; ensure disabled_subscribers.delete(subscriber); end`).

trails' port (`packages/activesupport/lib/error-reporter.ts`, `disable`) runs its
`finally` when the block returns. An async block returns at its first `await`,
so the subscriber is silenced only up to there:

```ts
await reporter.disable(s, async () => {
  await reporter.report(a);
  await reporter.report(b); // s receives b
});
```

The reviewer ran this with a synchronous subscriber. The same two reports in a
synchronous block are both silenced.

Converged shape: the block runs in `IsolatedExecutionState.fork` with its own
copy of the disabled list, and `rbEnsure` removes the subscriber once the block
has settled, as `Contexts.withEncryptionContext` does
(`packages/activerecord/lib/encryption/contexts.ts`). The rule is
`docs/porting/promises.md`, "A thread-local block stack forks per async block".
Waiting for the promise without the fork would silence concurrent siblings too.

## Acceptance criteria

- [ ] Two awaited reports in an async `disable` block are both silenced.
- [ ] A sibling flow that reports while that block is pending still reaches the
      subscriber.
- [ ] A synchronous block still answers its value, not a promise, and a raise or
      a rejection still re-enables the subscriber.
- [ ] The opening call carries `@inventedArm fork — PERMANENT`.
- [ ] The Rails `#disable` tests keep their names and assertions.
- [ ] The sentence on async blocks under "Disabling Notifications" in
      `packages/website/docs/guides/error-reporting.md` is removed.
