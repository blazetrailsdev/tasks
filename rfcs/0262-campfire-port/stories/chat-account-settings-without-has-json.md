---
title: "Chat: drop has_json and vendor/rails-main; Account settings on Rails 8.1.4.1 APIs"
status: in-progress
updated: 2026-12-15
rfc: "0262-campfire-port"
cluster: campfire-app
packages: ["examples", "activemodel"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11480
claim: "2026-12-15T20:50:23Z"
assignee: "chat-account-settings-without-has-json"
blocked-by: null
closed-reason: null
---

## Context

Operator ruling, 2026-12-15: no Rails 8.2 in trails. trails targets Rails 8.1.4.1 (`vendor/rails/v8.1.4.1`), and nothing is ported from Rails `main`.

`has_json` is the only 8.2 code in trails. It came in through two PRs:

- trails#11441 vendored Rails `main` at Campfire's locked revision as `vendor/rails-main/8b06b0eb98315cbbd6d7f526112cd8d909ff787c/`, with its entry at `vendor/sources.ts:1117` and its section in `vendor/README.md:196-207`.
- trails#11458 ported it as `packages/activemodel/lib/schematized-json.ts`, declared on `Model` (`packages/activemodel/lib/model.ts:2,124`), with tests in `packages/activemodel/test/schematized-json.test.ts`.

`examples/chat/app/models/account.ts:30` calls `this.hasJson("settings", { restrict_room_creation_to_administrators: false })`, following upstream `vendor/campfire/v1.5.13/app/models/account.rb:9`. `settings` is a `json` column (`db/schema.rb:19`). Upstream reads it at:

- `app/controllers/rooms_controller.rb:41`: `Current.account.settings.restrict_room_creation_to_administrators?`
- `app/controllers/accounts_controller.rb:22`: `permit(:name, :logo, settings: {})`
- `app/views/accounts/edit.html.erb:73-80`: `form.fields_for :settings, @account.settings`, a hidden field and a checkbox

## Acceptance criteria

- [ ] `schematized-json.ts`, its test, its `Model` declarations and any autoload or export entry are removed from Active Model
- [ ] `vendor/rails-main/`, its `vendor/sources.ts` entry and its `vendor/README.md` section are removed; nothing in the repo cites `rails-main` or `8b06b0eb`
- [ ] `Account` stores `settings` with Rails 8.1.4.1 APIs only (for example `store_accessor :settings, :restrict_room_creation_to_administrators` on the `json` column, with a `false` default), citing the 8.1.4.1 `file:line` it uses
- [ ] The room-creation check, the account settings form and its strong parameters keep upstream's behaviour: the default is `false`, toggling the checkbox persists, and a non-administrator is refused when the setting is on
- [ ] Each place that differs from upstream's code carries a receipt naming this ruling and upstream's `file:line`
- [ ] The chat app's model, controller and system tests for account settings and room creation pass

## Notes

Ported Campfire tests that call `settings.restrict_room_creation_to_administrators?` change with the call sites, each carrying a receipt.
