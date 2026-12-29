---
title: "raise-message-rows-left-on-the-mark-need-receipts"
status: in-progress
updated: 2026-12-29
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12025
claim: "2026-12-29T16:10:36Z"
assignee: "raise-message-rows-left-on-the-mark-need-receipts"
blocked-by: null
closed-reason: null
---

## Context

`converge-raises-that-differ-from-ruby` (trails#11989) converged the seeded `raise-message` marks down to 16 rows. Its first criterion lets a row stay only where a `PERMANENT` receipt explains it. That is unmet: `packages/parity/lib/api-compare/lint-raise-messages.ts` (`compareRaises`) reads no receipt, so the 16 are held by a count in `packages/<pkg>/parity/raise-message-mark.json` and nothing at the raise site says why. `pnpm parity:api:raises --report` prints them.

The message names a Ruby term that the port translates, and `folded` in `lint-raise-messages.ts` does not:

- `packages/activerecord/lib/connection-adapters.ts:66,71` (2 rows): "adapter package", "a package it depends on"; Ruby says "gem" (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters.rb:50,54`).
- `packages/trailties/lib/generators/base.ts:400`: "reserved by Trails"; Ruby says "reserved by Ruby on Rails" (`vendor/rails/v8.1.4.1/railties/lib/rails/generators/base.rb:279`).
- `packages/actionpack/lib/action-dispatch/testing/request-encoder.ts:54`: `MimeType.register` for `Mime::Type.register` (`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/testing/request_encoder.rb:26`).
- `packages/pagy/lib/classes/calendar/calendar.ts:68`: `TrailsI18nLoadError` and "The package '@blazetrails/trails-i18n'" (`vendor/pagy/43.8.9/gem/lib/pagy/classes/calendar/calendar.rb:29`).
- `packages/devise-two-factor/lib/models/two-factor-backupable.ts:61`: the hint quotes a `serialize` call in TypeScript (`vendor/devise-two-factor/v6.4.1/lib/devise_two_factor/models/two_factor_backupable.rb:38`).
- `packages/ember-cli-trails/lib/dev-server.ts:211`: the hint quotes an `EmberCli.configure` block in TypeScript (`vendor/ember-cli-rails/45cb1b89f00de6735934b0b2b3dd16e74e7f73c0/lib/ember_cli/dev_server.rb:155`).

The text or raise has no JS counterpart:

- `packages/trailties/lib/application.ts:525`: names the `.ts` path (`vendor/rails/v8.1.4.1/railties/lib/rails/application.rb:309`; `packages/trailties/CLAUDE.md`, "Config files are TypeScript modules").
- `packages/activestorage/lib/service/disk-service.ts:156` `pathFor`: "key has incompatible encoding" rescues `Encoding::CompatibilityError`, which a JS string cannot raise (`vendor/rails/v8.1.4.1/activestorage/lib/active_storage/service/disk_service.rb:126-127`).
- `packages/net-smtp/lib/smtp.ts:378,411,417` (3 rows) and `packages/net-smtp/lib/auth-cram-md5.ts:43`: guards on a missing openssl or digest library (`vendor/net-smtp/v0.5.1/lib/net/smtp.rb:354,391,400`, `lib/net/smtp/auth_cram_md5.rb:44`).
- `packages/et-orbi/lib/time.ts:83`: the hint drops the tzinfo-data advice (`vendor/et-orbi/v1.4.0/lib/et-orbi/time.rb:83`).

The port already does what Ruby does at run time, and the gate reads the source text:

- `packages/libxml-ruby/lib/attr.ts:126` and `document.ts:108`: `UnknownType` is never defined in the gem, so Ruby raises `NameError`, as the port does (`vendor/libxml-ruby/6.0.0/lib/libxml/attr.rb:83`, `document.rb:143`).

Two more rows are outside trails, in the sidekiq repository, which has no `raise-message-mark.json`. They keep its parity job red since 0.1.0-alpha0.20 (sidekiq#18), and nothing there may work around them:

- `render` in `lib/sidekiq/web/action.ts` (sidekiq 8.1.8, `lib/sidekiq/web/action.rb:144`): the message names `erb`, which that repository's `parity.config.ts` renames to `tse` in `conventions.tokenRenames`. `folded` hard-codes the Rails to Trails rename and does not read `tokenRenames`.
- `session` in `lib/sidekiq/web/action.ts` (`lib/sidekiq/web/action.rb:70-94`): the hint quotes setup code, which the port writes in TypeScript. It needs a `PERMANENT` receipt, added in the sidekiq repository once a release reads one.

## Acceptance criteria

- Each of the 16 rows is re-read against the Ruby line above, and converged where the port can raise the same class and text.
- A term the conventions translate everywhere is folded in `lint-raise-messages.ts`, not receipted per site.
- `pnpm parity:api:raises` reads a `PERMANENT` receipt at the raise's method, in a tag `no-freeform-comments` keeps, and fails on one that explains no differing raise.
- Every row still differing carries that receipt, and `raise-message-mark.json` is empty for each package above.
- The gate folds the `tokenRenames` of the `parity.config.ts` it runs under, so a message that differs only by such a rename (`erb` for `tse`) is no row. A test covers a rename other than Rails to Trails.
- The receipt works in a repository that is one gem and has no `raise-message-mark.json`: a receipted raise is no row there.
