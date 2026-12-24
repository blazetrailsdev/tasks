---
title: "devise-two-factor: accept a code once when two sign-ins arrive together"
status: draft
updated: 2026-12-23
rfc: "0000-devise-two-factor-gem-port"
cluster: two-factor-core
packages: ["devise-two-factor"]
deps: ["devise-two-factor-backupable"]
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

RFC § Design 5 and Open question 1. **Start only once the operator has answered the
question with "lock".** If the answer is "match upstream", close this story.

`consume_otp!`
(`vendor/devise-two-factor/v6.4.1/lib/devise_two_factor/models/two_factor_authenticatable.rb:75-86`) and
`invalidate_otp_backup_code!` (`two_factor_backupable.rb:34-50`) read, check and save
without a lock. In a trails prototype, two concurrent find-and-validate calls
with one code were both accepted 50 times out of 50, and 0 of 10 inside `withLock`. Both callers shared a
connection in that run, so the row lock itself is unproven.

`withLock` is at `packages/activerecord/lib/locking/pessimistic.ts:31`. It reloads the
record, and raises if the record has unsaved changes. trails opens SQLite transactions as
`IMMEDIATE` (`packages/activerecord/lib/connection-adapters/sqlite3-adapter.ts:221`).

## Acceptance criteria

- [ ] The check and the save run inside `withLock`, against the reloaded row, for both
      TOTP and backup codes. A model without `withLock`, such as upstream's test
      doubles, takes upstream's path.
- [ ] Two sign-ins with one code, on **two database connections**, accept exactly one, on
      SQLite, PostgreSQL and MariaDB. The test shows the connections differ, and fails
      without the lock.
- [ ] The same holds for one backup code. Two different backup codes used together both
      work, and neither works again.
- [ ] A record with unsaved changes gets a clear answer, tested: no code is accepted
      without being recorded as used.
- [ ] The deviation carries its receipt at the call site.
- [ ] A report for upstream is drafted for the operator. The worker does not send it.
