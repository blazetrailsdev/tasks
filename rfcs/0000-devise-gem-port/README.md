---
rfc: "0000-devise-gem-port"
title: "@blazetrails/devise: port devise and its mandatory dependencies to 100% parity"
status: draft
created: 2026-12-02
updated: 2026-12-02
owner: "@deanmarano"
packages:
  - devise
  - responders
  - orm-adapter
  - warden
  - trailties
  - actionpack
  - actionmailer
  - bcrypt
clusters:
  - devise-setup
  - orm-adapter
  - responders
  - devise-core
  - devise-models
  - devise-controllers
  - devise-views-mailers
  - devise-tests
  - devise-generators
related-rfcs:
  - "0220-warden-gem-port"
---

<!-- Unnumbered until merge: `scripts/finalize-rfc.mjs` swaps 0000 for the
     assigned number at merge. -->

# RFC — `@blazetrails/devise` and its mandatory dependencies

## Summary

Port devise 5.0.4 (`https://github.com/heartcombo/devise`, tag `v5.0.4`, the
latest release) to a new published package, `@blazetrails/devise`, at 100%
`parity:api` and 100% `parity:test`, together with every runtime dependency
devise's gemspec declares that trails does not already have:

| gemspec line (`devise.gemspec:30-34`) | trails today                                                                | Owned by                       |
| ------------------------------------- | --------------------------------------------------------------------------- | ------------------------------ |
| `warden ~> 1.2.3`                     | not ported; RFC 0220 is `postponed` with 18 open stories                    | the `0220-warden-gem-port` RFC |
| `orm_adapter ~> 0.1`                  | not ported                                                                  | this RFC                       |
| `bcrypt ~> 3.0`                       | `@blazetrails/bcrypt` (bcrypt-ruby 3.1.20)                                  | done                           |
| `railties >= 7.0`                     | `@blazetrails/trailties`                                                    | done                           |
| `responders` (any)                    | not ported; responders 3.2.1 depends only on `railties`/`actionpack >= 7.0` | this RFC                       |

Warden keeps its own RFC: its stories are already written and sized. This RFC
depends on it story by story (`deps:` naming warden story ids) and asks for
0220 to be reactivated alongside it (Open question 1).

## Motivation

Devise is the authentication library of the Rails ecosystem; a trails app that
signs users in today hand-rolls it. Measured on 2026-12-02 from shallow clones
of the three tags (sizes are `wc -l` of `.rb` files):

| gem               |                                    lib + app lines | `def`s |                                      test lines | tests |
| ----------------- | -------------------------------------------------: | -----: | ----------------------------------------------: | ----: |
| devise 5.0.4      | 7,047 (incl. ~1,050 generator lines and templates) |    504 | 10,436 (incl. the `test/rails_app` fixture app) |  ~850 |
| responders 3.2.1  |                                              1,028 |    ~90 |                                           1,637 |   ~70 |
| orm_adapter 0.5.0 |                                                418 |    ~40 |                                             539 |   ~30 |

Devise also ships 14 view templates under `app/views/devise/**` and
`config/locales/en.yml`. Nothing under `packages/` names devise, responders or
orm_adapter (`grep -rli "devise\|responders\|orm_adapter" packages` is empty),
and no story in the backlog does (`grep -rli` over `rfcs/` finds only RFC 0220,
which named devise as its future consumer and filed nothing for it).

## Design

### 1. Vendor anchors, packages and enrollment

Three new `vendor/sources.ts` entries, each comparison-enrolled, modelled on
`geared_pagination` / `addressable` (trails#11023):

- `devise` → `https://github.com/heartcombo/devise.git`, `ref: "v5.0.4"`,
  package `devise`, `libPath: "lib/devise"`, `libEntryFile: "lib/devise.rb"`,
  `testPath: "test"`. `app/` (controllers, mailer, helper) is part of the
  compared surface: the setup story extends the source's lib globs to include
  it, as actiontext's `app/` is.
- `responders` → `https://github.com/heartcombo/responders.git`,
  `ref: "v3.2.1"`, package `responders`. `lib/action_controller/respond_with.rb`
  and `responder.rb` reopen `ActionController`; they live in
  `@blazetrails/responders` under their Rails paths, with `ActionController`
  reached through `@blazetrails/actionpack` (the include runs at load, as the
  gem's `ActiveSupport.on_load(:action_controller)` does).
- `orm_adapter` → `https://github.com/ianwhite/orm_adapter.git`, pinned by SHA
  `93a6383012c81df718f424af50feca5478aa10c2` (tag `v0.5.0`), package
  `orm-adapter`.

Package names follow Node casing (`orm-adapter`); module and class names are
the Ruby ones (`OrmAdapter::ActiveRecord`, `Devise::Models::Confirmable`).

### 2. Devise is a Rails engine

`Devise::Engine < ::Rails::Engine` (`lib/devise/rails.rb`) is ported onto
trailties' `Engine`. Its initializer mounts `Warden::Manager` through
`config.app_middleware.use`, which is the wiring RFC 0220's
`mount-warden-manager-in-trails-middleware` story builds; the devise railtie
story depends on it. `devise_for` / `devise_scope` / `authenticate`
(`lib/devise/rails/routes.rb`) reopen `ActionDispatch::Routing::Mapper`; they
are installed on actionpack's `Mapper` by `include()` when the engine loads,
never on a carrier (CLAUDE.md, "A Ruby module is a JS object or a JS class").

### 3. Models are concerns on `ActiveRecord::Base`

`Devise::Models` (`lib/devise/models.rb`) is extended onto
`ActiveRecord::Base` in the ORM hook (`lib/devise/orm/active_record.rb`), and
`devise :database_authenticatable, …` includes each module's concern into the
model class in `Devise::ALL` order. Each `Devise::Models::*` concern is a
plain-object module with its `ClassMethods`; a `super` inside one binds through
`rbCallSuper`, since application models are an open set of includers (CLAUDE.md,
"A module included by an open set of classes binds `super` at include time").
Devise's `Devise::Models.config` defines class-level accessors per option with
`class_eval`; the port defines them with `classAttribute` / plain statics, the
Rails names kept.

Validations and saves are async in trails, so every devise model method whose
Rails body calls `save` / `valid?` / `update` becomes async, up to its first
async caller (CLAUDE.md, "Every promise has an owner").

### 4. Controllers, views, mailer and locale

`DeviseController` and its six subclasses port onto actionpack's
`ActionController::Base` and use `respond_with` from `@blazetrails/responders`.
Views are `.html.erb` in the gem; trails spells them `.html.tse` under the same
paths. `config/locales/en.yml` is shipped as-is and loaded through the engine's
i18n path. `Devise::Mailer` ports onto actionmailer.

### 5. The test application

Devise's tests boot `test/rails_app` (models, controllers, routes, schema,
initializer). It is mirrored under `packages/devise/test/rails_app/` file for
file, including its own `db/schema.rb` and migration: CLAUDE.md's canonical
schema rule binds activerecord's own tests, and here the upstream test schema
is devise's. Mongoid variants of the fixture models are not mirrored
(Non-goals).

### 6. bcrypt and the password hash

`Devise::Encryptor` calls `::BCrypt::Password.create` / `.new`; those are in
`@blazetrails/bcrypt`. A password digest produced by Ruby devise must verify in
trails and vice versa; the encryptor story adds a fixed-hash cross-check.

## Non-goals

- **Non-ActiveRecord ORMs.** `orm_adapter`'s `adapters/mongoid.rb`,
  `mongo_mapper.rb`, `data_mapper.rb`, devise's `orm/mongoid.rb`,
  `generators/mongoid/`, `test/rails_app/app/mongoid/**` and their specs: trails
  has no Mongoid / MongoMapper / DataMapper. Their unported-files rows become
  permanent once the operator rules (Open question 2), as Trilogy's are.
- **OmniAuth.** devise's `omniauthable` arm requires the `omniauth` gem, which
  is not a gemspec dependency. See Open question 3.
- **Warden itself.** Owned by RFC 0220.

## Alternatives considered

- **Fold warden into this RFC.** Rejected: 0220 already has 18 sized stories;
  moving them would churn ids for no gain. Cross-RFC `deps` express the order.
- **Port devise without responders**, inlining `respond_with`. Rejected:
  devise 5 calls `respond_with` throughout its controllers and
  `Devise::Controllers::Responder < ActionController::Responder`; inlining is
  invented surface and fails parity.

## Rollout

1. Setup — `devise-vendor-and-package-setup`, `responders-package-setup`,
   `orm-adapter-package-and-base` (parallel; warden's
   `warden-package-setup` in RFC 0220 alongside).
2. Dependencies — `orm-adapter-active-record-adapter`,
   `responders-action-controller-responder`, `responders-respond-with`,
   `responders-respond-with-test`, `responders-flash-responder`,
   `responders-http-cache-collection-controller-method`,
   `responders-generators`; RFC 0220's warden-core stories.
3. Devise core — `devise-module-config-and-orm`,
   `devise-mapping-and-models-dsl`, `devise-encryptor-token-generator-and-sanitizers`,
   `devise-test-rails-app`, `devise-strategies-and-hooks`, `devise-railtie-and-warden-mount`,
   `devise-routes`, `devise-routes-test`.
4. Models — `devise-models-authenticatable`,
   `devise-models-database-authenticatable`, `devise-models-confirmable`,
   `devise-models-confirmable-test`, `devise-models-recoverable-registerable`,
   `devise-models-rememberable-timeoutable-trackable`, `devise-models-lockable`,
   `devise-models-validatable`.
5. Controllers, views, mail — `devise-controllers-helpers`,
   `devise-controllers-url-helpers-and-store-location`, `devise-failure-app`,
   `devise-controller-base-and-sessions`,
   `devise-registrations-passwords-confirmations-unlocks-controllers`,
   `devise-views-and-helper`, `devise-mailer`.
6. Test support and integration — `devise-test-helpers`,
   `devise-integration-authenticatable-test`,
   `devise-integration-confirmable-recoverable-registerable-test`,
   `devise-integration-remaining-tests`.
7. Generators and close-out — `devise-generators`, `devise-omniauth`
   (pending Open question 3), `devise-parity-closeout`.

## Verification

- `pnpm parity:api --package devise`, `--package responders`,
  `--package orm-adapter`: 100% of methods and files, less only the rows the
  operator rules permanent under Non-goals.
- `pnpm parity:test -- --package <each>`: 100% of tests, same exclusions.
- RFC 0220's own verification (warden at 100%) holds.
- A worked example: a trails app generated with `trails generate devise:install`
  and `trails generate devise User` signs up, confirms, signs in, and signs out
  through a real request cycle (`devise-integration-*` stories).

## Open questions

1. **Reactivate RFC 0220.** Its stories are `draft` under a `postponed` RFC and
   never reach the queue. Recommendation: `pnpm tasks rfc-status
0220-warden-gem-port active` when this RFC goes active.
2. **Mongoid / MongoMapper / DataMapper rows permanent?** Recommendation: yes,
   as Trilogy's are; the close-out story records them.
3. **OmniAuth.** `lib/devise/omniauth.rb` raises unless `OmniAuth` is loaded;
   `omniauth/url_helpers.rb`, `models/omniauthable.rb` and
   `OmniauthCallbacksController` do not need it. Options: (a) port the
   gem-independent files and make `omniauth.rb` / `omniauth/config.rb`
   permanent rows; (b) file an omniauth gem port as its own RFC. Recommendation:
   (a) now, (b) only on demand. `devise-omniauth` assumes (a).

## Changelog

- 2026-12-02: initial RFC
