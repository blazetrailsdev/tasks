---
title: "devise-two-factor and rotp: README, real app and final parity"
status: claimed
updated: 2026-12-25
rfc: "0419-devise-two-factor-gem-port"
cluster: two-factor-close
packages: ["devise-two-factor", "rotp"]
deps:
  [
    "rotp-cli",
    "devise-two-factor-reads-rows-written-by-rails",
    "devise-two-factor-generator",
    "devise-two-factor-single-use-under-concurrency",
    "activerecord-db-encryption-init-task",
  ]
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: "2026-12-25T15:32:29Z"
assignee: "devise-two-factor-single-use-under-concurrency"
blocked-by: null
---

## Context

RFC § Verification. The last story. Upstream's README
(`vendor/devise-two-factor/v6.4.1/README.md`, 301 lines) is where its security advice
lives, so ours has to carry it.

## Acceptance criteria

- [ ] `parity:api` is 100% and `parity:test` is 91 of 91 and 29 of 29, with no
      `unportedFiles` row and no skip. `parity:promises` is zero for both.
- [ ] The devise-two-factor README covers: never list `databaseAuthenticatable` too;
      set `signInAfterResetPassword` to false; the other sign-in paths that skip the
      code; permitting `otpAttempt`; Lockable's double count; awaiting `super` in
      `isValidForAuthentication`; keeping the secret out of JSON; both backup-code
      column types, with a `serialize` call that works.
- [ ] The rotp README shows `verify` compared with `!= null`.
- [ ] Every README example is run by a test or by the guides type check.
- [ ] An app made with `trails new`, Devise and the generator is driven through setup, a
      refused sign-in, a sign-in and a backup code. The PR body shows it.
- [ ] A test shows that the default log filter hides `otpAttempt` and that `inspect`
      hides `otp_secret`.
