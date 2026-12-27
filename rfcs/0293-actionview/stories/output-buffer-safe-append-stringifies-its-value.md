---
title: "OutputBuffer#safeAppend appends as String#<< does, instead of stringifying its value"
status: draft
updated: 2026-12-27
rfc: "0293-actionview"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails' `OutputBuffer#safe_concat` (alias `safe_append=`) is `@raw_buffer << value`, a bare `String#<<`
with no `to_s`: `vendor/rails/v8.1.4.1/actionview/lib/action_view/buffers.rb:56-60`. Under ruby 3.3.11 a
Symbol or a Float raises `TypeError` ("no implicit conversion of Symbol into String"), and `65` appends `A`.

trails' `OutputBuffer#safeAppend` (`packages/actionview/lib/buffers.ts`) appends `String(value)`, so
`safeAppend(65)` writes `65`, `safeAppend(1.5)` writes `1.5` and `safeAppend(Symbol.for("a"))` writes
`Symbol(a)`. Only the `nil` arm raises.

trails#11959 converged the same `<<` in Builder: `lshift` in `packages/builder/lib/xmlmarkup.ts` appends a
string natively and sends any other value through `rbStrSend(target, "append", text)`.
`StreamingBuffer#safe_concat` does call `to_s`, so it is not affected.

## Acceptance criteria

- [ ] `OutputBuffer#safeAppend` (and `safeConcat`) appends as `String#<<` does: a String or `SafeBuffer` as it is, an Integer as a code point, and `TypeError` with MRI's message for `nil`, a Symbol, a Float or any other object without `to_str`.
- [ ] The hand-written `nil` arm is gone if the `String#<<` path raises the same message.
- [ ] Callers in ActionView and in compiled templates that pass a non-String are found, and converted with `to_s` where Rails converts.
- [ ] A test in `packages/actionview/test/buffers.trails.test.ts` pins each case and fails on the unfixed code.
