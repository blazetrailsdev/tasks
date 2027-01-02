---
title: 'ruby-compat: make toSym read a binary String and tell ":a" from "a"'
status: in-progress
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: text-and-serialization
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12201
claim: "2027-01-02T01:51:47Z"
assignee: "big-decimal-rounds-an-integer-to-the-precision-argument"
blocked-by: null
closed-reason: null
---

## Context

ruby-compat's `toSym` (`packages/ruby-compat/lib/object.ts:1736`) and the `stringToSym` it calls
(`packages/ruby-compat/lib/symbol.ts`) differ from `String#to_sym`
(`rb_str_intern`, `vendor/ruby/v3.3.11/symbol.c:862`) in two ways:

- A binary String (`Uint8Array`) raises `NoMethodError`. In MRI `"Any".b.to_sym` is `:Any`, the same Symbol as `"Any".to_sym`.
- `stringToSym` returns a String that starts with a colon unchanged, so `toSym("Any")` and `toSym(":Any")` are both `":Any"`. In MRI `":Any".to_sym` is `:":Any"`, a different Symbol.

Found in trails PR 12051. `Expression`'s constructor (`packages/flipper/lib/expression.ts`) could not use `toSym` for the gem's
`@name.to_sym`, because an expression named `":Any"` in stored JSON would then have found the function `Any`, where the gem raises `UnknownFunction`.
It reads the name with `stringValue` instead.

Converged shape: `toSym` reads a `Uint8Array` as text first. For the colon, callers of `toSym` and `stringToSym` that pass
an already code-only Symbol (`":name"`) rely on the current result, so sort those callers from the ones that pass a String that is data.
A String that is data gets the data-position spelling, `Symbol.for(name)` (RFC 0466).

## Acceptance criteria

- [ ] `toSym` on the bytes of `Any` answers the same Symbol as on `"Any"`.
- [ ] No caller that passes a String holding data reads `":Any"` and `"Any"` as one Symbol; the PR lists the callers it checked.
- [ ] A test covers both, with values checked against MRI.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`toSym("Any")` and `toSym(":Any")` are one value. `toSym` of the bytes raises `NoMethodError`, where Ruby answers `:Any`.
