---
title: "kernelInteger answers an inexact number for a String past 2^53, and rejects a Uint8Array"
status: draft
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: ["ruby-compat", "msgpack"]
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

Ruby's `Integer("1" + "0" * 150)` answers the exact Bignum
(`rb_str_convert_to_inum`, `vendor/ruby/v3.3.11/bignum.c:4246`). ruby-compat's
`kernelInteger` (`packages/ruby-compat/src/kernel-integer.ts`) answers a JS
`number` for the same String: `kernelInteger((10n ** 150n).toString())` is
`1e+150`, so every digit past 2^53 is lost silently. It also raises
`TypeError: can't convert String into Integer` for a `Uint8Array`, the binary
String seat (`rbToInteger`, `kernel-integer.ts:124`), where Ruby parses a
binary String as it parses any other.

Found porting `vendor/msgpack/v1.8.0/spec/factory_spec.rb:355-359` ("invokes
the packer if registered with `oversized_integer_extension: true`"), whose
unpacker is `method(:Integer)`. `packages/msgpack/src/factory.test.ts` stands
in with `BigInt(new TextDecoder().decode(data))`.

## Converged so far

Checked against trails `5cb66df290` on 2026-12-14.

- `kernelInteger` answers an exact `bigint` past 2^53. A `Uint8Array` still raises `TypeError`.

## Acceptance criteria

- [ ] `kernelInteger` parses a `Uint8Array` as the binary String it is, with a test that fails on the baseline.
- [ ] The "registering an ext type for Integer" tests in `packages/msgpack/test/factory.test.ts` (`:467`) pass `kernelInteger` as the unpacker, as the gem spec passes `method(:Integer)`.
- [ ] `kernelInteger`'s declared return type is `number | bigint`, which it already answers (`packages/ruby-compat/lib/kernel-integer.ts:35` says `number`), and its callers are audited for it.
