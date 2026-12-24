---
title: "ruby-compat: a lone colon is a String, not a Symbol"
status: in-progress
updated: 2026-12-24
rfc: "0422-rails-i18n-gem-port"
cluster: trails-i18n-setup
packages: ["ruby-compat", "i18n"]
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#11797
claim: "2026-12-24T15:42:02Z"
assignee: "is-symbol-refuses-a-lone-colon"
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

**The trade-off.** trails spells the empty Symbol `":"` too, so the two cannot both be
right. This story chooses the String, because a colon is real text in a translation and an
empty Symbol names nothing. One existing test asserts the other reading:
`packages/ruby-compat/test/object.trails.test.ts:164`, where `":"` inspects as `:""`.

## Acceptance criteria

- [ ] `isSymbol(":")` is false and `isSymbol(":a")` is true. `packages/ruby-compat/README.md`
      says the empty Symbol has no spelling.
- [ ] `packages/i18n/lib/backend/flatten.ts:109` tests for a link with `isSymbol`, not
      `startsWith(":")`.
- [ ] A test in `packages/i18n` stores `":"` as a translation and passes it as a
      `default:`. Both come back as `":"`, from the `Simple` and `KeyValue` backends.
- [ ] The case at `object.trails.test.ts:164` is updated: `":"` inspects as a String.
- [ ] These are the builders in `ruby-compat` and `i18n` that can be handed an empty name.
      A test pins what each does with `""`, and none raises: `stringToSym`
      (`symbol.ts:54`), `intern` and `toSym` (`string/method-table.ts:182-183`), JSON's
      `symbolizeNames` (`json.ts:111`), Psych's (`psych/visitors/to-ruby.ts:405`,
      `psych/class-loader.ts:60`), Marshal loading a Symbol (`marshal.ts:1529`, `:1534`),
      and i18n's key symbolizing (`utils.ts:59`, `backend/key-value.ts:129`).

## Definition of done

No other package is audited. The list comes from searching those two packages' `lib` for
`` `:${ `` and leaving out the matches whose name is never empty.
