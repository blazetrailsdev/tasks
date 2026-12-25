---
title: "devise-two-factor: port the TwoFactorAuthenticatable model and its shared examples"
status: in-progress
updated: 2026-12-25
rfc: "0419-devise-two-factor-gem-port"
cluster: two-factor-core
packages: ["devise-two-factor"]
deps:
  [
    "devise-two-factor-package-setup",
    "rotp-hotp-and-provisioning-uri",
    "parity-credits-shared-examples-shipped-in-lib",
  ]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11831
claim: "2026-12-25T00:32:49Z"
assignee: "devise-two-factor-authenticatable-model"
blocked-by: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 6 and 10.

- `vendor/devise-two-factor/v6.4.1/lib/devise_two_factor/models/two_factor_authenticatable.rb`
  (110 lines): `included` `:9-12`, `otp_secret` `:14-20`, `validate_and_consume_otp!`
  `:36-51`, `consume_otp!` `:75-86`, `ClassMethods` `:88-107`
- `lib/devise_two_factor/spec_helpers.rb` (8 lines) and
  `spec_helpers/two_factor_authenticatable_shared_examples.rb` (140)
- `spec/devise/models/two_factor_authenticatable_spec.rb` (57 lines): 17 examples
  with the shared ones

In trails: `devise()` applies options before including the module
(`packages/devise/lib/models.ts:106-118`); `encrypts` is in
`packages/activerecord/lib/encryption/encryptable-record.ts`; `travelTo` is at
`packages/activesupport/lib/testing/time-helpers.ts:104`.

A prototype of this model worked in trails on 2026-12-23: the getter override,
encryption, assignment and saving.

## Acceptance criteria

- [ ] `validateAndConsumeOtpBang` and `consumeOtpBang` are async, and every call to
      them and to `saveBang` is awaited.
- [ ] `validateAndConsumeOtpBang` resolves to `true` or `false` and nothing else.
      It is `false` for a null, empty or blank code and for a blank secret.
- [ ] A code works once. After a later code is used, an earlier one that is still
      within the drift is refused.
- [ ] `consumed_timestep` of 0 counts as consumed.
- [ ] Whitespace is removed with Ruby's `\s` set (`[ \t\r\n\f\v]`).
- [ ] The `otp_secret` getter falls back to `legacyOtpSecret()`. Assigning, dirty
      tracking and saving still work on a real record, and the stored column is not
      plain text.
- [ ] `otpEncryptedAttributeOptions` works from `Devise`, from the `devise()` call,
      and when null.
- [ ] `requiredFields` makes `checkFieldsBang` report a missing column.
- [ ] `addModule` registers `twoFactorAuthenticatable` first in `Devise.ALL`, using the
      existing `insertAt` (`packages/devise/lib/devise.ts:412-427`). Until
      `devise-two-factor-authenticatable-strategy` lands, signing in raises for the
      missing strategy; it never lets anyone in.
- [ ] `cleanUpPasswords` clears `otpAttempt` and calls `super`.
- [ ] `@blazetrails/devise-two-factor/spec-helpers` exports the shared examples as a
      function an app can call on its own model.
- [ ] All 17 examples pass under their upstream names, `nill` spelling included.
