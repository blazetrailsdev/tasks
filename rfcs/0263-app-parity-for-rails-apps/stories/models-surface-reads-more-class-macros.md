---
title: "Models surface: read has_secure_token, normalizes and the other class macros, and an app's own"
status: in-progress
updated: 2026-12-27
rfc: "0263-app-parity-for-rails-apps"
cluster: null
packages: ["app-parity"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11919
claim: "2026-12-27T03:18:51Z"
assignee: "gem-registry-lists-vitest-matchers-spec-gems"
blocked-by: null
closed-reason: null
---

## Context

The `models` surface compares only the macros `MacroCall` lists in `packages/app-parity/lib/extract-ruby-app.rb`, and the same list in `packages/app-parity/lib/models.ts`. Active Record and Active Model have more class macros that Rails models call. A port that leaves one out is not reported:

- `has_secure_token` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/secure_token.rb`), which Writebook's `Session` calls (`vendor/writebook/v1.2.9/app/models/session.rb:4`)
- `accepts_nested_attributes_for` (`nested_attributes.rb`), `attribute` (`attributes.rb`), `normalizes` (`vendor/rails/v8.1.4.1/activemodel/lib/active_model/attributes/normalization.rb`), `generates_token_for` (`token_for.rb`), `encrypts` (`encryption/encryptable_record.rb`), `alias_attribute`, `attr_readonly` (`readonly_attributes.rb`)

An app's own macros (`positioned_within`, `has_markdown` in Writebook) are not read either. The controllers level has `levels.controllers.filters` for that; the models level has no such key.

## Acceptance criteria

- [ ] The macros above are read on both sides, with their names and options.
- [ ] A `levels.models` key, like `levels.controllers.filters`, adds the app's own macros by their Ruby names.
- [ ] Tests cover both, and Writebook's config lists `positioned_within` and `has_markdown`.
