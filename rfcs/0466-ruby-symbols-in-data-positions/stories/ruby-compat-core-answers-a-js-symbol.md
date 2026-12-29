---
title: "ruby-compat: inspect, to_s, class and equality answer a JS symbol as a Ruby Symbol"
status: in-progress
updated: 2026-12-28
rfc: "0466-ruby-symbols-in-data-positions"
cluster: ruby-compat-core
packages: ["ruby-compat", "actionview"]
deps: ["data-symbol-rule-in-claude-md"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#12000
claim: "2026-12-28T16:04:44Z"
assignee: "ruby-compat-core-answers-a-js-symbol"
blocked-by: null
closed-reason: null
---

## Context

The serializers in this RFC pass a `Symbol.for("name")` to shared ruby-compat functions that expect the
colon form. In `packages/ruby-compat/lib/object.ts` these are `rbObjClass` (`:78`), the method lookup
(`:1132`), `toSym` (`:1684`), `toS` (`:1724`), `rbFSend`'s name (`:1853`) and `rbInspect` (`:2298`); in
`include.ts` it is `rbObjIsKindOf` (`:605-606`).

`rbObjAsString` in `object.ts` is another: it ends in `String(value)`, which answers `"Symbol(a)"` for
`Symbol.for("a")`. ActionView's `OutputBuffer#append` reaches it through `htmlEscape`, so
`<%= Symbol.for("a") %>` writes `Symbol(a)` where Rails writes `a`
(`vendor/rails/v8.1.4.1/actionview/lib/action_view/buffers.rb`, `OutputBuffer#<<`, `value.to_s`). Found in
the review of trails#11959.

The change is additive. The colon form keeps working until
`shared-dispatchers-stop-reading-the-colon`.

## Acceptance criteria

- [ ] For `Symbol.for("a b")`, `rbInspect` answers `:"a b"`, `toS` answers `a b`, `rbObjClass` answers `rbCSymbol`, `rbObjIsKindOf(x, rbCSymbol)` is true and `rbObjIsKindOf(x, rbCString)` is false.
- [ ] `rbObjAsString(Symbol.for("a"))` answers `a`, and `<%= Symbol.for("a") %>` renders `a`, pinned by an ActionView test.
- [ ] `rbEqual` tells `Symbol.for("a")` from `"a"`, and a ruby-compat `Hash` keeps both as separate keys in insertion order.
- [ ] Sorting Symbols compares names; comparing a Symbol with a String raises as MRI does.
- [ ] A trails brand (`Symbol.for("@blazetrails/...")`) and a well-known symbol are never read as a Ruby Symbol by a caller that walks keys.
- [ ] Each expected value is checked against `ruby` 3.3.11 and cites its `vendor/ruby` line.
- [ ] `toI` and `toF` raise MRI's `NoMethodError` for a JS symbol.

## Verification

```bash
pnpm vitest run packages/ruby-compat/test/symbol.trails.test.ts
```
