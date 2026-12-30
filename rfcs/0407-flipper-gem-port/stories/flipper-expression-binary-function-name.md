---
title: "flipper: find an expression function named by a binary String"
status: in-progress
updated: 2026-12-30
rfc: "0407-flipper-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 25
priority: null
pr: trails#12051
claim: "2026-12-30T01:10:29Z"
assignee: "flipper-expression-binary-function-name"
blocked-by: null
closed-reason: null
---

## Context

`Expression`'s constructor (`packages/flipper/lib/expression.ts:80`) reads the function name with `rbObjAsString`, which
returns a `Uint8Array` as it is. A binary String as the name, such as a `Uint8Array` key in a `Map`, is then looked up
as its joined bytes and raises `uninitialized constant Flipper::Expressions::65,110,121`.

The gem reads `@name = name.to_s` and then `function_name = @name.to_sym`
(`vendor/flipper/v1.5.1/lib/flipper/expression.rb`, `Expression#initialize`), and looks `function_name` up in
`Expressions.constants(false)`. In Ruby `"Any".b.to_sym == :Any`, so the function is found. The port omits the `to_sym`
step and uses the `to_s` result for both.

A plain object or parsed JSON cannot carry such a key, so only a `Map` or a ruby-compat `Hash` reaches this.
Found in the review of trails#12001.

Converged shape: `functionName` is the Symbol name `to_sym` answers for `this.name`, a separate step as in the gem.
ruby-compat has `toSym` (`packages/ruby-compat/lib/object.ts:1736`): check how it treats a `Uint8Array`, and fix it
there if it does not read ASCII bytes as the same Symbol as the text.

## Acceptance criteria

- [ ] `Expression.build` on a `Map` whose key is the bytes of `Any` answers the same expression as the String key `"Any"`.
- [ ] An unknown binary name raises `UnknownFunction` with the name as text, not as joined byte values.
- [ ] A trails test covers both, checked against the real gem.
