---
title: "devise-two-factor: a small Devise app for the sign-in tests"
status: in-progress
updated: 2026-12-25
rfc: "0419-devise-two-factor-gem-port"
cluster: two-factor-core
packages: ["devise-two-factor"]
deps: ["devise-two-factor-authenticatable-model"]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11831
claim: "2026-12-25T00:32:51Z"
assignee: "devise-two-factor-test-app"
blocked-by: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 9. Upstream tests no
sign-in and ships no app, so this one has no Ruby counterpart to mirror.

`packages/devise-invitable/test/trails-app` (about 700 lines) is the precedent: it
boots on devise's own test-app boot. This app needs far less of it: one controller,
the stock Devise views and no mailer.

## Acceptance criteria

- [ ] The app lives in `packages/devise-two-factor/test/trails-app` and boots on SQLite,
      PostgreSQL and MariaDB.
- [ ] Its `User` has the columns upstream's generator adds, plus `otp_backup_codes` as a
      string array on PostgreSQL and serialized text elsewhere, and Lockable's columns.
- [ ] A second model lists `databaseAuthenticatable` as well, for the bypass test in
      `devise-two-factor-authenticatable-strategy`.
- [ ] Encryption keys come from the app's config, set before the models load.
- [ ] `config/initializers/devise.ts` has the Warden block upstream's generator writes
      (`devise_two_factor_generator.rb:28-36`):
      `manager.defaultStrategies({ scope: "user" }).unshift("twoFactorAuthenticatable")`,
      and the same for the bypass model's scope. A test reads the resulting order.
- [ ] Its sessions controller permits `otpAttempt`, as upstream's README shows.
- [ ] Smoke test: a page that needs no sign-in renders, and a saved `User` reads back its
      `otp_secret`, which is encrypted in the database.
- [ ] No test here opens a protected page or signs in. The strategy does not exist yet,
      and Warden raises for a missing one (`packages/warden/lib/proxy.ts:326`).
