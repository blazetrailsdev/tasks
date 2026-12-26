---
title: "ruby-compat: OptionParser's String, Array, Regexp and radix acceptors, with accept/reject"
status: draft
updated: 2026-12-26
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 180
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/lib/optparse.ts` (after trails#11900) registers only the `Object`, `NilClass`,
`Integer`, `Float` and `Numeric` acceptors on `DefaultList`, and has no public `accept` / `reject`.
MRI also has, in `vendor/ruby/v3.3.11/lib/optparse.rb`:

- `accept(String, /.+/m)` (`:1977`), `accept(Array)` (`:2080`), `accept(Regexp, ...)` (`:2090`),
  `DecimalInteger` / `OctalInteger` / `DecimalNumeric` (`:2024`, `:2037`, `:2050`).
- `OptionParser#accept` and `#reject` (`:1186`, `:1199`), over `List#accept` / `#reject` (`:837`, `:853`),
  whose pattern defaults to `/.*/m`.

A JS constructor with no acceptor is a function, so `_makeSwitch` takes `on("--name=VAL", String)`,
`Array` or `RegExp` for the block: the switch then calls `String(value)` or `RegExp(value)`
as its handler and yields that, or raises `argument block given twice` when a real block follows.
MRI converts with the acceptor, and raises `unsupported argument type: X` for a class it does not
know (`:1447-1448`).

`TrueClass` / `FalseClass` (`:2071`, `:2075`) belong to `optparse-no-prefixed-switches`.

## Acceptance criteria

- The acceptors above are registered with MRI's patterns and conversions.
- `OptionParser#accept` and `#reject` are ported, with `List#reject` and the default pattern.
- A class with no acceptor raises `ArgumentError` `unsupported argument type: X`, as far as a class can be told from a block.
- The matching tests of `test_acceptable.rb` and the `Regexp` cases in `vendor/ruby/v3.3.11/test/optparse/` are ported by name.
