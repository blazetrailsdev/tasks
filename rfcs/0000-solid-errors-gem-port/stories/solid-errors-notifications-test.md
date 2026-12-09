---
title: "Port the notifications tests"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-core
packages: ["solid-errors"]
deps: ["solid-errors-engine-dummy-app-and-subscriber-tests"]
deps-rfc: []
est-loc: 160
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §5. The code is already ported: `Error#publish_resolved`
(`vendor/solid_errors/v0.9.1/app/models/solid_errors/error.rb:33`, `:96-98`)
and `Occurrence#publish_events` (`occurrence.rb:12`, `:31-35`). This story
ports the file that exercises them end to end.

Test: `vendor/solid_errors/v0.9.1/test/solid_errors/notifications_test.rb`
(5): "a new error publishes error_created and occurrence_created", "a repeat
of an unresolved error publishes only occurrence_created", "a resolved error
that occurs again publishes error_reopened and occurrence_created",
"resolving an error publishes error_resolved", "updating a resolved error
without changing its resolution publishes nothing".

The helper `capture_events` (`:51-56`) subscribes a five-argument callback to
`/\.solid_errors\z/` with `ActiveSupport::Notifications.subscribed` and strips
the suffix with `delete_suffix`.

## Acceptance criteria

- [ ] `test/solid-errors/notifications.test.ts` ports the 5 tests under their
      names, with `capture_events` and `report_raised_error` as file-local
      helpers of the same names.
- [ ] The events fire after commit, inside the test's transaction. The test
      transaction is non-joinable (`packages/activerecord/lib/connection-adapters/abstract/connection-pool.ts:396`),
      so each `save` opens a savepoint transaction that runs commit callbacks
      (`transaction.ts:778`, `runCommitCallbacks = !currentTransaction.joinable`,
      as `transaction.rb` has it). No test disables transactional tests to
      see an event.
- [ ] The first test's payload assertion compares records with Ruby `==`
      (same class and id), through the vitest matcher that does.
- [ ] The fourth test asserts the whole event list equals
      `[["error_resolved", {error: error}]]`: exactly one event, with a
      payload of exactly one key.
- [ ] No source file changes. If a test fails, the fix goes in the model
      story's file and the PR says what was wrong.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/solid-errors/notifications.test.ts
pnpm parity:test
```
