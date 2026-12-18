---
title: "hashAset: async-set receivers are typed, never any/object"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: lint/typing"
---

## Context

`hashAset` (`packages/ruby-compat/lib/hash.ts:546-560`, Ruby `Hash#[]=`,
`vendor/ruby/v3.3.11/hash.c:2018`) returns `Promise<T>` at run time whenever the
receiver's own `set` is async, but only its first overload types that: a
receiver typed `any` or `object` takes the synchronous `T` overload (trails#11174
made `any` do so to clear false `no-floating-promises` findings). An unawaited
`hashAset(x as any, ...)` over an async receiver (an `ActionDispatch::Request::Session`,
the #11161 bug) is then invisible to the lint.

## Acceptance criteria

- Every `hashAset` / `hashAref` / `hashDelete` call site whose receiver can be a
  session or other async-`set` object types the receiver as its real class, so
  the promise overload is selected and the call is awaited.
- No call site passes such a receiver typed `any` or `object`.
- `pnpm parity:promises` stays green.
