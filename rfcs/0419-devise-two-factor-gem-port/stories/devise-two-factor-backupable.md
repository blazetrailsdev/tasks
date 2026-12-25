---
title: "devise-two-factor: port backup codes"
status: in-progress
updated: 2026-12-25
rfc: "0419-devise-two-factor-gem-port"
cluster: two-factor-core
packages: ["devise-two-factor"]
deps: ["devise-two-factor-authenticatable-strategy"]
deps-rfc: []
est-loc: 550
priority: null
pr: trails#11831
claim: "2026-12-25T00:32:57Z"
assignee: "devise-two-factor-backupable"
blocked-by: null
---

## Context

RFC § Design 7.

- `vendor/devise-two-factor/v6.4.1/lib/devise_two_factor/models/two_factor_backupable.rb`
  (61 lines): `generate_otp_backup_codes!` `:17-30`, `invalidate_otp_backup_code!`
  `:34-50`
- `lib/devise_two_factor/strategies/two_factor_backupable.rb` (27)
- `lib/devise_two_factor/spec_helpers/two_factor_backupable_shared_examples.rb`
  (117) and `spec/devise/models/two_factor_backupable_spec.rb` (32): 12 examples,
  one of which, `raises a meaningful error`, RSpec never runs

A prototype saved an array changed in place on SQLite, PostgreSQL and MariaDB. Both
column types compare with the raw database value
(`packages/activerecord/lib/type/serialized.ts:70`,
`packages/activerecord/lib/connection-adapters/postgresql/oid/array.ts:121`).

## Acceptance criteria

- [ ] `addModule` registers `twoFactorBackupable` after Devise's own modules, as
      `lib/devise-two-factor.rb:39-40` does.
- [ ] `generateOtpBackupCodesBang` returns the plain codes, assigns bcrypt hashes and
      does not save. The pepper is used.
- [ ] `invalidateOtpBackupCodeBang` is async, awaits `saveBang`, and resolves to `true`
      or `false`.
- [ ] A used code is gone after a reload, the others still work, and the list is stored
      as a string array on PostgreSQL and as serialized text on SQLite and MariaDB.
- [ ] A column that is not an array raises `TypeError` with upstream's message, in the
      trails spelling of the `serialize` hint.
- [ ] Every equal element is removed, as `Array#delete` does.
- [ ] Signing in through a request: a valid backup code with the right password works
      once; a used, wrong, empty or missing code, an array, and a valid code with a
      wrong password are all refused.
- [ ] The test app's Warden block gains
      `manager.defaultStrategies({ scope: "user" }).unshift("twoFactorBackupable")` after
      the line for `twoFactorAuthenticatable`, as upstream's README describes. The order is
      then `twoFactorBackupable`, `twoFactorAuthenticatable`, and a test checks it.
- [ ] In that order, a TOTP code and a backup code each sign in. With Lockable, a failed
      attempt counts twice. A TOTP sign-in counts one failure on the way, then resets the
      count, so a user one failure short of the limit is locked out by a valid TOTP code. The
      README says so.
- [ ] The shared examples are exported from `spec-helpers`.
- [ ] All 12 examples pass under their upstream names. `raises a meaningful error` runs
      without its `unless:` filter.
