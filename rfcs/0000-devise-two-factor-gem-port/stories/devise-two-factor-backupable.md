---
title: "devise-two-factor: port backup codes"
status: draft
updated: 2026-12-23
rfc: "0000-devise-two-factor-gem-port"
cluster: two-factor-core
packages: ["devise-two-factor"]
deps: ["devise-two-factor-authenticatable-strategy"]
deps-rfc: []
est-loc: 550
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

RFC § Design 7.

- `vendor/devise-two-factor/v6.4.1/lib/devise_two_factor/models/two_factor_backupable.rb`
  (61 lines): `generate_otp_backup_codes!` `:17-30`, `invalidate_otp_backup_code!`
  `:34-50`
- `lib/devise_two_factor/strategies/two_factor_backupable.rb` (27)
- `lib/devise_two_factor/spec_helpers/two_factor_backupable_shared_examples.rb`
  (117) and `spec/devise/models/two_factor_backupable_spec.rb` (32): 11 examples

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
- [ ] Both strategies together: a TOTP code and a backup code each sign in, and a
      failed attempt with Lockable counts twice, as upstream does.
- [ ] The shared examples are exported from `spec-helpers`.
- [ ] All 11 examples pass under their upstream names.
