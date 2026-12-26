---
title: "byte-backed-string-answers-the-ordering-operators"
status: in-progress
updated: 2026-12-26
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11879
claim: "2026-12-26T05:22:25Z"
assignee: "byte-backed-string-answers-the-ordering-operators"
blocked-by: null
closed-reason: null
---

## Context

A `Uint8Array` is the seat for a byte-backed Ruby String, but it does not answer the ordering operators. `_operatorBound` and `isComparable` in `packages/ruby-compat/lib/object.ts` exclude it, and `cmp` in `packages/ruby-compat/lib/comparable.ts` has no arm for it, on either side. `rbStrCmp` (`packages/ruby-compat/lib/string/support.ts`) takes two JS strings.

In ruby 3.3.11, `"b".b > "a".b` and `"b".b > "a"` are `true`, `"b".b > 1` raises `ArgumentError`, and `"é" > "é".b` is `true`: `rb_str_cmp` (`vendor/ruby/v3.3.11/string.c:3696`) orders by bytes, then length, then, where the two are not comparable, by encoding index.

`Flipper::Expressions::Comparable.call` (`vendor/flipper/v1.5.1/lib/flipper/expressions/comparable.rb:9`) reaches this: `GreaterThan.call(bytes("b"), bytes("a"))` is `true` in Ruby and `false` in trails. Found in the review of trails#11879.

## Acceptance criteria

- `cmp`, `rbFSend` and `rbObjRespondTo` order a `Uint8Array` against a `Uint8Array` and against a JS string, in both directions, as `rb_str_cmp` does, the encoding tie-break included.
- A trails test pins the cases above against ruby 3.3.11.
