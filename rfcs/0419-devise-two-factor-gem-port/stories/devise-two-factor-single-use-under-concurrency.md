---
title: "devise-two-factor: accept a code once when two sign-ins arrive together"
status: closed
updated: 2026-12-25
rfc: "0419-devise-two-factor-gem-port"
cluster: two-factor-core
packages: ["devise-two-factor"]
deps: ["devise-two-factor-backupable"]
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: "2026-12-25T15:32:29Z"
assignee: "devise-two-factor-single-use-under-concurrency"
blocked-by: null
closed-reason: "Operator answered RFC 0419 open question 1 with no: match the gem, which takes no lock. The devise-two-factor README keeps its warning that two simultaneous sign-ins can use one code twice."
---

## Context

RFC § Design 5 and Open question 1. **Start only once the operator has answered the
question with "yes".** If the answer is "no", close this story.

The code to protect is `consumeOtpBang`
(`vendor/devise-two-factor/v6.4.1/lib/devise_two_factor/models/two_factor_authenticatable.rb:75-86`)
and `invalidateOtpBackupCodeBang` (`two_factor_backupable.rb:34-50`).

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
