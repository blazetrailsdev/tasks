---
title: "actionview's active-record-unit registers its after-fork reconnect hook"
status: in-progress
updated: 2026-12-31
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trails#12122
claim: "2026-12-31T15:59:48Z"
assignee: "actionview-active-record-unit-registers-its-after-fork-hook"
blocked-by: null
closed-reason: null
---

## Context

`vendor/rails/v8.1.4.1/actionview/test/active_record_unit.rb:137-139` registers

```ruby
ActiveSupport::Testing::Parallelization.after_fork_hook do
  ActiveRecordTestConnector.reconnect
end
```

`packages/actionview/test/support/active-record-unit.ts:90` omits it under
`@missingRailsCall after_fork_hook — PERMANENT`, so the ported
`ActiveRecordTestConnector.reconnect` (`:51`) has no caller.
`active-record-unit-registers-parallelization-after-fork-hook` was closed as
PERMANENT because `Testing::Parallelization` had no port. trails#12111 ported it:
`Parallelization.afterForkHook`
(`packages/activesupport/lib/testing/parallelization.ts:18`), so the reason no
longer holds.

Converged shape, at the same place in the file as Rails:

```ts
Parallelization.afterForkHook(async () => {
  await ActiveRecordTestConnector.reconnect();
});
```

Nothing runs the after-fork hooks in actionview's own Vitest suite, so this
restores the registration and changes no test's behavior there.

## Acceptance criteria

- `active-record-unit.ts` registers `ActiveRecordTestConnector.reconnect` through `Parallelization.afterForkHook`, as `active_record_unit.rb:137-139` does.
- The `@missingRailsCall after_fork_hook` receipt is deleted, and no baseline row replaces it.
- The actionview tests that import `active-record-unit.ts` pass.
