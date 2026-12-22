---
title: "devise-passwordless: port Models::MagicLinkAuthenticatable, its strategy and hook"
status: in-progress
updated: 2026-12-22
rfc: "0388-devise-passwordless-gem-port"
cluster: passwordless-core
packages: ["devise-passwordless"]
deps: ["devise-passwordless-tokenizers", "devise-passwordless-monkeypatch"]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11721
claim: "2026-12-22T16:35:21Z"
assignee: "devise-passwordless-f72a"
blocked-by: null
closed-reason: null
---

## Context

`lib/devise/models/magic_link_authenticatable.rb` (138; conditional
definitions `:15-30`, `send_magic_link` `:36`, `ClassMethods` `:69`, `Devise`
accessors `:108-138` with the `passwordless_tokenizer` deprecation reader),
`lib/devise/strategies/magic_link_authenticatable.rb` (56),
`lib/devise/hooks/magic_link_authenticatable.rb` (10). RFC § Design 3–4.

## Acceptance criteria

- [ ] The concern binds through `rbCallSuper`; with
      `:database_authenticatable` also enabled, devise's
      `password_required?` / `password` answer, as in Ruby.
- [ ] The strategy is registered with `Warden::Strategies.add` and the hook
      with `Warden::Manager.after_set_user`, at their Rails names.
- [ ] `send_magic_link` delivers through the passwordless mailer and is async.
