---
title: "ruby-compat: to_s of a native JS Error is its message, without the class-name prefix"
status: draft
updated: 2026-12-23
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Ruby's `Exception#to_s` is the exception's message
(`exc_to_s`, `vendor/ruby/v3.3.11/error.c:1463`), so `"#{e}"` for
`RuntimeError.new("boom")` is `boom`.

ruby-compat answers that for its own `Exception` classes but not for a native JS
`Error`, whose `toString` prefixes the class name:

- `rbObjAsString(new RuntimeError("boom"))` is `"boom"`
- `rbObjAsString(new Error("boom"))` is `"Error: boom"`

`rbObjAsString` (`packages/ruby-compat/lib/object.ts:2525`) calls
`value.toString()` with no arm for a native `Error`, and `toS` (`:1706`) and
`JSON.generate` / `JSON.dump` go through it. The right answer already exists in
`excToS` (`packages/ruby-compat/lib/exc-to-s.ts:13-20`), and `rbInspect`
(`object.ts:2298`) already treats a native `Error` as an exception. JS runtime
errors are native, so interpolating a rescued one differs from Ruby. Found
porting lograge (trails#11767), where a native error in `customOptions` is
logged as `Error: boom`.

## Acceptance criteria

- [ ] `rbObjAsString` and `toS` answer the message for a native `Error`, as `exc_to_s` does, and the class name when the message is nil, by the rule `excToS` has.
- [ ] A native `Error` subclass that defines its own `toString` still answers through it, as a Ruby subclass overriding `to_s` does.
- [ ] `JSON.dump({ x: new Error("boom") })` is `{"x":"boom"}`.
- [ ] Callers that relied on the class-name prefix are found and corrected.
- [ ] Tests cover each case in `packages/ruby-compat/test/`.
