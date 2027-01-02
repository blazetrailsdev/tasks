---
title: "Port Ruby's Class === as one ruby-compat test, in place of the source regexes in reflection.ts and CallTemplate.build"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: configuration-and-errors
packages: ["activerecord", "activesupport", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12213
claim: "2027-01-02T11:31:55Z"
assignee: "class-eqq-hand-rolled-as-fragile-source-regex"
blocked-by: null
closed-reason: null
---

## Context

Two ports stand in for Ruby's `Class === x` (`Module#===`, `rb_mod_eqq`,
`vendor/ruby/v3.3.11/object.c:1771`, registered at `:4430`) by testing the source text of a function:

- `ensureOptionNotGivenAsClassBang` (`packages/activerecord/lib/reflection.ts:367`) tests
  `/^class[\s{]/.test(Function.prototype.toString.call(x))`, where Rails checks
  `options[option_name].class == Class` (`activerecord/lib/active_record/reflection.rb:360-364`).
- `CallTemplate.build` (`packages/activesupport/lib/callbacks.ts`) has a stronger two-arm test.

In trails#7982 the reviewer showed that the first regex misclassifies valid classes:

- `class/**/{}` and `class // c\n{}`: a comment right after `class` fails `[\s{]`;
- `new Proxy(SomeClass, {})`: `toString` reports `function () { [native code] }`;
- built-in constructors.

So `ensureOptionNotGivenAsClassBang` lets a proxied class through with no `ArgumentError`.

The two-arm test that trails#7982 gave `CallTemplate.build`, and the reviewer accepted, is:

- (a) `/^class(?=[\s{/])(?:\s|\/\*[\s\S]*?\*\/|\/\/[^\n]*\n)*[^(\s/]/` on the
  source, which skips comments and rejects a method named `class`; or
- (b) `[native code]` source, a non-writable own `prototype`, and not frozen.
  This catches a Proxy of a class or a built-in, while keeping frozen or
  hand-locked ordinary functions as functions.

The one residual is a frozen Proxy of a class, which JS cannot tell apart from a function without `[[Call]]`.

## Acceptance criteria

- [ ] A single ruby-compat port of the `Class === x` test, named per `docs/ruby-ts-conventions.md`, with the two-arm body above and its `object.c` cite. Check first for an existing `rbObjIsKindOf`-style export.
- [ ] `CallTemplate.build` (Rails `when ::Proc`, `activesupport/lib/active_support/callbacks.rb:501`) and `packages/activerecord/lib/reflection.ts:367` use it, and their inline regexes are deleted.
- [ ] `ensure_option_not_given_as_class!` raises for `class/**/{}` and for a Proxy of a class, each with a regression test that fails on the old regex.
- [ ] `parity:api:calls`, `parity:api:calls:args` and `parity:api:extra:gate` stay green.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`belongsTo` with a proxied class as `className` raises nothing.
