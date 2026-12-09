---
title: "Port Occurrence#clear_resolved_errors and the occurrence tests"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-core
packages: ["solid-errors"]
deps: ["solid-errors-engine-dummy-app-and-subscriber-tests"]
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

RFC §10. `vendor/solid_errors/v0.9.1/app/models/solid_errors/occurrence.rb:13`
and `:42-61`.

- `:13` — `after_create_commit :clear_resolved_errors, if:
:should_clear_resolved_errors?`.
- `:42-53` — in one `transaction`: delete occurrences
  `where(error: SolidErrors::Error.resolved)` and
  `where(created_at: ...SolidErrors.destroy_after.ago)`; then delete
  `SolidErrors::Error.resolved.where.missing(:occurrences)`.
- `:55-61` — `should_clear_resolved_errors?`: false unless `destroy_after`,
  false unless it responds to `ago`, false unless `(id % 100).zero?`.

Test: `vendor/solid_errors/v0.9.1/test/models/solid_errors/occurrence_test.rb`
(4): "do not destroy if destroy_after is not set", "destroy old occurrences
every 100 insertions if destroy_after is set", "not destroy if errors are
unresolved", "context reads back as a hash when the database reports its json
column as text". The helper `simulate_99_old_exceptions` (`:56-60`) reports
one error, optionally resolves every error with `update_all`, then rewrites
the occurrence with `update!(id: 99, created_at: 1.day.ago)` so the next
insert is id 100.

## Acceptance criteria

- [ ] The callback is declared third, after `send_email` and
      `publish_events`, and both methods are `@internal`.
- [ ] `where(error: Error.resolved)` is a subquery on the association, not a
      loaded id list, and `where(created_at: ...x)` is a beginless exclusive
      range: `created_at < x`. A test asserts the SQL has no `BETWEEN` and no
      `<=`, through the quote-regex helper so it holds on all three adapters.
- [ ] `where.missing(:occurrences)` is
      `packages/activerecord/lib/relation/query-methods.ts:108`'s `missing`,
      and `delete_all` on a relation with a left join works on SQLite,
      PostgreSQL and MariaDB. If an adapter rejects it, the fix is in
      ActiveRecord (Rails rewrites it as a subquery) and is filed there.
- [ ] `destroy_after.respond_to?(:ago)` is `rbObjRespondTo`, so a `Duration`
      passes and a bare number does not.
- [ ] `(id % 100).zero?` uses Ruby's modulo; ids are positive, and the port
      says what it does for a non-integer primary key.
- [ ] `test/models/solid-errors/occurrence.test.ts` ports the 4 tests under
      their names. The second passes only if both deletes run: the old
      occurrence and its now-empty resolved error go, the new error and
      occurrence stay, and both counts are unchanged.
- [ ] `update!(id: 99, …)` rewrites the primary key and the next insert gets
      100 on each adapter CI runs. Where an adapter's sequence does not
      follow a hand-written id (PostgreSQL), the test sets the sequence the
      way Rails' own tests do, and the PR says so.
- [ ] The fourth test changes the column type inside the test
      (`change_column … :context, :text`) and calls `resetColumnInformation`
      in a `finally`. It runs on SQLite; on a lane where `change_column` on a
      json column needs a cast, it is gated the way Rails gates
      adapter-specific tests, not skipped everywhere.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/models/solid-errors/occurrence.test.ts
pnpm parity:changed
```
