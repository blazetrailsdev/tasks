---
title: "ruby-compat: a lone colon is a String, not a Symbol"
status: draft
updated: 2026-12-23
rfc: "0000-rails-i18n-gem-port"
cluster: rails-i18n-setup
packages: ["ruby-compat", "i18n"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

RFC § Design 3. `isSymbol` (`packages/ruby-compat/lib/symbol.ts:27`) is true for any
string that starts with a colon, `":"` included. No Ruby Symbol is written that way: the
empty one is `:""`.

Tatar's `errors.template.body` is the string `":"`. `Simple#lookup` takes it for a Symbol
and resolves it (`packages/i18n/lib/backend/simple.ts:109`), so
`I18n.t("errors.template.body", { locale: "tt" })` returns the whole Tatar table. Ruby
returns `":"`. Nothing in trails reads that key, so the effect today is limited to an app
that does, or that has a `":"` translation of its own.

## Acceptance criteria

- [ ] `isSymbol(":")` is false and `isSymbol(":a")` is true.
- [ ] Every place that builds a Symbol from a name that may be empty has been checked, and
      the PR says what was found.
- [ ] A test in `packages/i18n` stores `":"` as a translation and reads it back.
