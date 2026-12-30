---
title: "devise-two-factor: public types for its model members"
status: in-progress
updated: 2026-12-30
rfc: "0424-devise-gallery-example"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#12061
claim: "2026-12-30T04:15:30Z"
assignee: "devise-two-factor-modules-have-public-types"
blocked-by: null
closed-reason: null
---

## Context

trails#12045 gave each of Devise's own model modules a public interface an app can merge:
`Devise.Models.<Module>` for the instance members and `Devise.Models.<Module>.ClassMethods`
for the class members, declared in `packages/devise/lib/models/*.ts`.
`devise-extension-modules-have-public-types` does the same for `devise-invitable`,
`devise-passwordless` and `devise-security`. No story covers `devise-two-factor`.

`packages/devise-two-factor/lib/namespaces.ts:3-7` adds its two modules to `DeviseModels`
only as values, and `packages/devise-two-factor/lib/models/two-factor-authenticatable.ts:19`
and `two-factor-backupable.ts:13` keep the class members in private interfaces. An app
cannot merge the exported `TwoFactorAuthenticatable` class whole: its methods have a
private `this` type, and its members are not the ones a model sees. So these repeat the
members by hand:

- `packages/devise-two-factor/test/trails-app/app/models/application-record.ts:6-28`
- `packages/devise-two-factor/test/trails-app/app/models/user.ts:7-14`
- `examples/devise-gallery/app/models/two-factor-user.ts:6-15`

The Ruby members to type are in
`vendor/devise-two-factor/v6.4.1/lib/devise_two_factor/models/two_factor_authenticatable.rb`:
`otp_secret` (`:14`), `legacy_otp_secret` (`:26`), `validate_and_consume_otp!` (`:36`),
`otp` (`:53`), `current_otp` (`:57`), `otp_provisioning_uri` (`:61`), `clean_up_passwords`
(`:66`), and `ClassMethods` (`:88-102`). `two_factor_backupable.rb` has
`generate_otp_backup_codes!` (`:17`), `invalidate_otp_backup_code!` (`:34`) and
`ClassMethods` (`:54`).

Write each instance member as a method or accessor signature, not through `Included<>`: a
mapped member is a property, and a subclass method that overrides it is TS2425.

## Acceptance criteria

- [ ] `Devise.Models.TwoFactorAuthenticatable` and `Devise.Models.TwoFactorBackupable`, each
      with its `ClassMethods`, are public interfaces in the shape trails#12045 settled on,
      config accessors included.
- [ ] The package's test app and `examples/devise-gallery/app/models/two-factor-user.ts` use
      them, with no hand-written copy of a member the two modules add.
- [ ] A type test covers a merged model and a subclass override, compares each interface with
      its module class, and fails without the change.
