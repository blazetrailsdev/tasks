---
rfc: "0000-devise-security-gem-port"
title: "@blazetrails/devise-security: port devise-security 0.18.0 (password expiry/history, session limits, paranoid verification)"
status: draft
created: 2026-12-16
updated: 2026-12-16
owner: "@deanmarano"
packages:
  - devise-security
  - devise
  - activemodel
  - rails-email-validator
clusters:
  - security-setup
  - security-models
  - security-web
  - security-generators
  - security-tests
related-rfcs:
  - "0273-devise-gem-port"
  - "0309-devise"
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — `@blazetrails/devise-security`: port devise-security

## Summary

Port devise-security 0.18.0 (`https://github.com/devise-security/devise-security`,
tag `v0.18.0`, SHA `29ac90938436471498353328b61ee82d3e946341`, latest release on
2026-12-16; the gem was `devise_security_extension` until it was renamed) to a
new published package, `@blazetrails/devise-security`, at 100% `parity:api` and
`parity:test`. Upstream adds eight Devise modules (the port registers seven;
Open question 3) for enterprise password and session
policy: `:password_expirable`, `:secure_validatable` (with
`PasswordComplexityValidator`), `:password_archivable` (password history),
`:session_limitable`, `:session_non_transferable`, `:expirable` (inactive
account expiry), `:security_questionable` and `:paranoid_verification`, plus
optional captcha / security-question patches on devise's controllers. It sits
on `@blazetrails/devise` (the `0273-devise-gem-port` RFC).

## Motivation

These are the policies compliance regimes ask for and that a trails app on
Devise cannot express today. Measured on 2026-12-16 from a shallow clone of
`v0.18.0`:

| tree                             | lines | notes                                                             |
| -------------------------------- | ----: | ----------------------------------------------------------------- |
| `lib/devise-security/**` + entry | 1,377 | 8 model modules, 4 hooks, 2 patches, validator, helpers           |
| `app/controllers/devise/**`      |   130 | `PasswordExpiredController`, `ParanoidVerificationCodeController` |
| `app/views/devise/**`            | 2 ERB | `password_expired/show`, `paranoid_verification_code/show`        |
| `config/locales/*.yml`           |    18 | `en.yml` plus 17 translations                                     |
| `lib/generators/**`              |    78 | install generator + initializer template                          |
| `test/**` (excl. `test/dummy`)   | 2,186 | 144 tests across 18 files                                         |
| `test/dummy/**`                  | 1,024 | fixture app incl. Mongoid shims                                   |

**Prior art.** `grep -rli "devise.security\|security_extension\|password_expirable\|session_limitable" rfcs/ archive/`
finds nothing. No `packages/devise-security`; `vendor/sources.ts` has no
`devise-security` source, so the gem is not vendored. `devise_security_extension`
(the pre-rename gem) is obsolete and not ported separately.

## Design

### 1. Vendor anchor, package and enrollment

`devise-security` → `https://github.com/devise-security/devise-security.git`,
`ref: "v0.18.0"`, package `devise-security`, `libPath: "lib/devise-security"`,
`libEntryFile: "lib/devise-security.rb"`,
`extraLibPaths: ["app/controllers", "lib/./generators"]`, `testPath: "test"`.
The gem name is already kebab-case; the package is `@blazetrails/devise-security`
and the Ruby namespace `DeviseSecurity` is kept.

Runtime dependency (`devise-security.gemspec`: `devise >= 4.3.0`):
`@blazetrails/devise`; `@blazetrails/activemodel` for
`PasswordComplexityValidator` (an `ActiveModel::EachValidator`).

### 2. Upstream layout

```text
lib/devise-security.rb                       118  Devise mattr_accessors (:15-90), autoloads (:96-99),
                                                  add_module × 8 (:104-111)
lib/devise-security/rails.rb                  19  Engine: on_load include Helpers (:5-7), to_prepare Patches.apply (:9-17)
lib/devise-security/routes.rb                 17  Mapper#devise_password_expired, #devise_verification_code
lib/devise-security/patches.rb                29  Patches.apply: conditional includes into devise controllers (:12-24)
lib/devise-security/patches/controller_{captcha,security_question}.rb 20, 22
lib/devise-security/controllers/helpers.rb   131
lib/devise-security/hooks/{expirable,paranoid_verification,password_expirable,session_limitable}.rb 12, 5, 7, 44
lib/devise-security/models/{password_expirable 122, secure_validatable 159, password_archivable 87,
                            session_limitable 38, expirable 127, security_questionable 19,
                            paranoid_verification 40, database_authenticatable_patch 36}.rb
lib/devise-security/models/compatibility{,/active_record_patch,/mongoid_patch}.rb
lib/devise-security/models/active_record/old_password.rb 5
lib/devise-security/validators/password_complexity_validator.rb 62
app/controllers/devise/{password_expired 72, paranoid_verification_code 58}_controller.rb
test/test_complexity_validator.rb (32), test_secure_validatable.rb (23), test_paranoid_verification.rb (14),
test_secure_validatable_overrides.rb (10), test_database_authenticatable_patch.rb (8), test_password_expirable.rb (7),
test_password_archivable.rb (6), test_session_limitable.rb (6), test_compatibility.rb (2), i18n_test.rb (2),
test_install_generator.rb (1), controllers/* (3+9+11+3), integration/* (2+2+3)
```

### 3. Port notes

- **Eight `add_module` calls** (`lib/devise-security.rb:104-111`) use the
  ported `Devise.add_module`. `:session_non_transferable` points at
  `devise-security/models/session_non_transferable`, which does not exist in
  `v0.18.0` (`ls lib/devise-security/models/`); Ruby's `autoload` fails only
  when the constant is referenced. The port does not register it
  (Open question 3).
- **`Patches.apply` runs in `to_prepare`** (`rails.rb:9-17`), including
  `ControllerCaptcha` / `ControllerSecurityQuestion` into devise's
  controllers when the matching `Devise.*` flag is set. These are includes into
  classes at prepare time, which `include()` supports; the patches' `included`
  blocks add `prepend_before_action`s. A second `to_prepare` must not
  double-include: guard with `isModuleIncluded`, as Ruby's `include` is
  idempotent.
- **`Compatibility` picks a patch by `DEVISE_ORM`**
  (`models/compatibility.rb:3,12`) with `constantize`. Only the ActiveRecord
  arm is ported; it is a known name, so it is an ES import, not a lookup.
- **`secure_validatable` validates email with an external `EmailValidator`**
  (`models/secure_validatable.rb:60-65`), and `Devise.email_validation`
  defaults to `true` (`lib/devise-security.rb:36-37`). The gem does not ship
  the validator; its test app requires `rails_email_validator`
  (`test/dummy/config/initializers/devise.rb:3`), which this RFC ports
  (Open question 1).
- **Captcha.** `valid_captcha_if_defined?` (`controllers/helpers.rb:31-33`)
  calls `valid_captcha?` only `if defined?`, and the controller tests define
  it as a singleton method (`test/controllers/test_captcha_controller.rb:26`).
  No captcha gem is needed; the port checks the method with
  `rbObjRespondTo`.
- **Hooks** register `Warden::Manager.after_set_user` callbacks;
  `session_limitable`'s stores `unique_session_id` in the warden session
  (`hooks/session_limitable.rb`), which reads through the ported
  `Warden::SessionSerializer`.
- Views `.tse` and locales `.ts`, as devise's are.

## Non-goals

- **Mongoid:** `models/compatibility/mongoid_patch.rb`,
  `models/mongoid/old_password.rb`, `orm/mongoid.rb`, `test/dummy/app/mongoid/**`,
  `test/dummy/app/models/mongoid/**` and `test/orm/mongoid.rb` are permanent
  rows, as RFC 0273 Open question 2 ruled.
- **SimpleCov / pry setup** in `test/test_helper.rb`: test tooling, not ported.
- **`devise_security_extension`:** the pre-rename gem; superseded by this one.

## Alternatives considered

- **Split into one package per module.** Rejected: upstream ships one gem with
  one version and one test suite.

## Rollout

1. Setup — `vendor-devise-security-source`, `devise-security-package-setup`, `rails-email-validator-gem-port`
2. Core — `devise-security-config-add-module-and-compatibility`, `devise-security-password-complexity-and-secure-validatable`, `devise-security-password-expirable-and-archivable`, `devise-security-session-limitable-and-expirable`, `devise-security-paranoid-verification-and-security-questionable`
3. Web — `devise-security-engine-helpers-routes-and-patches`, `devise-security-controllers-views-and-locales`
4. Tooling — `devise-security-install-generator`
5. Tests and close — `devise-security-test-dummy-app`, `devise-security-controller-and-integration-tests`, `devise-security-parity-closeout`

## Verification

`pnpm parity:api --package devise-security` at 100% and `parity:test`
matching all 144 upstream tests (142 in `test_*.rb` plus `i18n_test.rb`), Mongoid rows permanent.

## Open questions

All resolved on 2026-12-16:

1. **`EmailValidator`.** Resolved by the operator: port `rails_email_validator`
   0.1.4 (`https://github.com/phatworx/rails_email_validator`, tag `v0.1.4`,
   73 lines in `lib/rails_email_validator.rb`, 6 specs) as
   `@blazetrails/rails-email-validator`, filed in this RFC as
   `rails-email-validator-gem-port`. `Devise.email_validation` keeps its
   upstream default of `true`.
2. **Order against devise_invitable.** No action: both gems append to
   `Devise.ALL` in load order, as in Ruby.
3. **`session_non_transferable` without a model file.** Resolved by the
   operator: skip it. The port does not register `:session_non_transferable`;
   `lib/devise-security.rb:108` is the one unported line, receipted at the
   registration site and recorded by `devise-security-parity-closeout`.

## Changelog

- 2026-12-16: initial RFC
- 2026-12-16: open questions resolved by the operator
