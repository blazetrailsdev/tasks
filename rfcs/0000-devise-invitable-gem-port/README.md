---
rfc: "0000-devise-invitable-gem-port"
title: "@blazetrails/devise-invitable: port devise_invitable 3.1.0 (invite-by-email)"
status: draft
created: 2026-12-16
updated: 2026-12-16
owner: "@deanmarano"
packages:
  - devise-invitable
  - devise
  - actionmailer
  - activejob
clusters:
  - invitable-setup
  - invitable-models
  - invitable-controllers-mailer
  - invitable-generators
  - invitable-tests
related-rfcs:
  - "0273-devise-gem-port"
  - "0309-devise"
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — `@blazetrails/devise-invitable`: port devise_invitable

## Summary

Port devise_invitable 3.1.0 (`https://github.com/scambra/devise_invitable`,
tag `v3.1.0`, SHA `63ae24b411b514ee34ae1fe21ec283cd840386ec`, the latest
release on 2026-12-16) to a new published package,
`@blazetrails/devise-invitable`, at 100% `parity:api` and `parity:test`. The
gem adds Devise's `:invitable` module: an existing user invites a new one by
email, the invitee receives a tokenised link, and accepting it sets a password
and signs them in. It is the first Devise add-on trails ports, built on top of
`@blazetrails/devise` (the `0273-devise-gem-port` RFC, whose stories are all
done except `devise-parity-closeout`).

## Motivation

Invite-only sign-up is the most common Devise extension in Rails apps, and a
trails app that wants it today must hand-roll the token, mailer and acceptance
controller. Measured on 2026-12-16 from a shallow clone of `v3.1.0` (`wc -l` of
`.rb` files):

| tree                              | lines | notes                                                                       |
| --------------------------------- | ----: | --------------------------------------------------------------------------- |
| `lib/devise_invitable/**` + entry | 1,646 | `models.rb` alone is 852                                                    |
| `app/controllers/**`              |   146 | `Devise::InvitationsController`, `DeviseInvitable::RegistrationsController` |
| `lib/generators/**` (+ templates) |   370 | AR and Mongoid install/upgrade generators, views generator                  |
| `app/views/devise/**`             | 4 ERB | `invitations/{new,edit}`, `mailer/invitation_instructions.{html,text}`      |
| `config/locales/*.yml`            |    20 | `en.yml` plus 19 translations                                               |
| `test/**` (excl. `rails_app`)     | 2,371 | 200 tests across 14 files                                                   |
| `test/rails_app/**`               |   777 | fixture app: `User`, `Admin`, `Octopussy`, five controllers                 |

**Prior art.** `grep -rli "invitable" rfcs/ archive/` finds nothing: no story,
RFC or archived plan names devise_invitable. `packages/` has no
`devise-invitable` (or `devise_invitable`) package, and `vendor/sources.ts`
has no `devise_invitable` source, so the gem is not vendored.

## Design

### 1. Vendor anchor, package and enrollment

A new `vendor/sources.ts` entry, modelled on devise's own
(`vendor/sources.ts`, `name: "devise"`, `extraLibPaths` covering `app/`):

- `devise_invitable` → `https://github.com/scambra/devise_invitable.git`,
  `ref: "v3.1.0"`, package `devise-invitable`, `libPath: "lib/devise_invitable"`,
  `libEntryFile: "lib/devise_invitable.rb"`,
  `extraLibPaths: ["app/controllers", "lib/./generators"]`, `testPath: "test"`.

Package name follows Node casing: `devise_invitable` → `devise-invitable`,
published as `@blazetrails/devise-invitable`. Module and class names stay Ruby's
(`DeviseInvitable::Inviter`, `Devise::Models::Invitable`,
`Devise::InvitationsController`). Runtime dependencies follow the gemspec
(`devise_invitable.gemspec`: `actionmailer >= 7.0`, `devise >= 5.0`):
`@blazetrails/devise`, `@blazetrails/actionmailer`, plus
`@blazetrails/activejob` for `InvitationDeliveryJob`
(`lib/devise_invitable/invitation_delivery_job.rb:1-15`).

### 2. Upstream layout

```text
lib/devise_invitable.rb                     164  Devise mattr_accessors (:42-146), Devise.add_module :invitable (:164)
lib/devise_invitable/rails.rb                30  Engine: on_load(:action_controller) include Helpers (:14-16),
                                                 Mailers::Helpers.include Mailer (:21-23),
                                                 after_initialize prepend Mapping/ParameterSanitizer (:25-28)
lib/devise_invitable/models.rb              852  Devise::Models::Invitable (:27), ClassMethods (:593)
lib/devise_invitable/models/authenticatable.rb 17
lib/devise_invitable/invitation.rb          127  DeviseInvitable::Invitation < invitation_base (:11), 3.x separate table
lib/devise_invitable/acceptance_token.rb     58
lib/devise_invitable/inviter.rb              62
lib/devise_invitable/invitation_delivery.rb 114
lib/devise_invitable/invitation_delivery_job.rb 15
lib/devise_invitable/migrator.rb            113  2.x → 3.x data migration
lib/devise_invitable/{mapping,routes,mailer,parameter_sanitizer,controllers/helpers}.rb
app/controllers/devise/invitations_controller.rb 124
app/controllers/devise_invitable/registrations_controller.rb 22
lib/generators/{devise_invitable,active_record,mongoid}/**
test/models/invitable_test.rb (88 tests), separate_invitations_test.rb (20), models_test.rb (17),
test/integration/invitation_test.rb (25), invitation_remove_test.rb (2),
test/functional/{controller_helpers,registrations_controller}_test.rb (10, 6),
test/mailers/{invitation_mail,parent_mailer}_test.rb (11, 2),
test/jobs/invitation_delivery_job_test.rb (7), routes_test.rb (5),
generators_test.rb (4), generators/views_generator_test.rb (2), lazy_loading_test.rb (1)
```

### 3. How it hooks into the devise port

- `Devise.add_module :invitable, controller: :invitations, model: …, route: { invitation: [nil, :new, :accept] }`
  (`lib/devise_invitable.rb:164`) calls the ported `Devise.add_module`; the
  `mattr_accessor`s above it (`:42-146`) become `Devise`'s module attributes,
  defined before any include, as the devise port defines its own.
- The engine's `after_initialize` prepends `DeviseInvitable::Mapping` and
  `DeviseInvitable::ParameterSanitizer` (`rails.rb:25-28`) with ruby-compat
  `prepend()`; both prepend targets are framework classes, so their `super`
  is inlined or bound with `rbCallSuper` per CLAUDE.md, "A module included by
  an open set of classes binds `super` at include time".
- `Devise::Mailers::Helpers.include DeviseInvitable::Mailer` (`rails.rb:21-23`)
  is an include into a module after that module has been included by
  `Devise::Mailer`. That is the "method defined on a module after it is
  included" case: the story either orders the include before `Devise::Mailer`
  loads, or marks `Mailers::Helpers` reopenable (CLAUDE.md, "A reopenable
  module"). Open question 1.
- `Devise::Models::Invitable` is a plain-object concern with `ClassMethods`,
  bound onto application models with `rbCallSuper` (open set of includers), as
  RFC 0273 § Design 3 does for devise's own model modules. Saves and
  validations are async, so `invite!`, `accept_invitation!` and
  `revoke_invitation!` are async.
- Views are `.html.tse`, kebab-cased (`invitation-instructions.html.tse`), as
  `packages/devise/app/views/devise/mailer/*.html.tse` are. Locales ship as
  `.ts` modules beside devise's (`packages/devise/lib/config/locales/en.ts`).

### 4. Tests

The fixture app `test/rails_app` is ported as devise's was
(`devise-test-rails-app`), reusing the devise port's test-app boot. Its tests
use `Capybara::DSL` and `mocha/minitest` (`test/test_helper.rb:9-10,21-23`):
Capybara calls go through the integration-session helper the devise port
already uses for webrat-shaped `visit`/`fill_in`/`click_button`, and mocha
stubs become `vi.spyOn`.

## Non-goals

- **Mongoid:** `lib/generators/mongoid/**`, `test/orm/mongoid.rb` and the
  Mongoid arms of `invitation.rb` are permanent unported-files rows, as RFC
  0273 Open question 2 ruled for devise.
- **`lib/devise_invitable/migrator.rb` and the `upgrade` generators:** they
  migrate 2.x column-based invitations to 3.x tables; a trails app starts on
  3.x. Proposed permanent (Open question 2).
- **Capybara as a package:** not ported here; see § Design 4.

## Alternatives considered

- **Port devise_invitable 2.x (columns on the user table).** Rejected: 3.x is
  the maintained line and requires devise `>= 5.0`, which matches the vendored
  devise 5.0.4.
- **Fold into `@blazetrails/devise`.** Rejected: it is a separate gem with its
  own gemspec, version and tests; `parity:api` compares per source.

## Rollout

1. Setup — `vendor-devise-invitable-source`, `devise-invitable-package-setup`
2. Core — `devise-invitable-config-and-add-module`, `devise-invitable-invitation-records`, `devise-invitable-models`
3. Web — `devise-invitable-engine-and-mapping`, `devise-invitable-controllers`, `devise-invitable-mailer-delivery-and-job`, `devise-invitable-views-and-locales`
4. Tooling — `devise-invitable-generators`
5. Tests and close — `devise-invitable-test-rails-app`, `devise-invitable-invitable-model-test`, `devise-invitable-separate-invitations-and-models-tests`, `devise-invitable-integration-and-functional-tests`, `devise-invitable-parity-closeout`

## Verification

`pnpm parity:api --package devise-invitable` reports 100% of the compared
`lib/` + `app/controllers` surface, and `parity:test` matches all 200 upstream
tests (less permanent Mongoid-only rows) on the SQLite, PG and MariaDB lanes.

## Open questions

1. **`Mailers::Helpers` late include.** Order the `DeviseInvitable::Mailer`
   include before `Devise::Mailer` is defined, or mark
   `Devise::Mailers::Helpers` reopenable. Recommendation: reopenable, since an
   application's `Devise.parent_mailer` may load first, exactly the race the
   upstream comment at `rails.rb:18-20` describes.
2. **Migrator and upgrade generators.** Permanent rows, or port them for apps
   migrating data from a Rails devise_invitable 2.x database. Recommendation:
   permanent.

## Changelog

- 2026-12-16: initial RFC
