---
title: "kernelInteger rejects a Uint8Array, the binary String Ruby's Integer() parses"
status: draft
updated: 2026-12-07
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat", "msgpack"]
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Ruby's `Integer()` parses a binary String as it parses any other
(`rb_str_convert_to_inum`, `vendor/ruby/v3.3.11/bignum.c:4280`). ruby-compat's
`kernelInteger` raises `TypeError: can't convert String into Integer` for a
`Uint8Array`, the binary String seat (`rbToInteger`,
`packages/ruby-compat/lib/kernel-integer.ts:177`).

The other half of this story has landed: a String past 2^53 answers an exact
`bigint`, and the declared return type is `number | bigint`. Checked against trails `296bd62ad9` on 2026-12-28.

Found porting `vendor/msgpack/v1.8.0/spec/factory_spec.rb:355-359` ("invokes
the packer if registered with `oversized_integer_extension: true`"), whose
unpacker is `method(:Integer)`. `packages/msgpack/test/factory.test.ts` stands
in with `BigInt(new TextDecoder().decode(data))`.

## Acceptance criteria

- [ ] `kernelInteger` parses a `Uint8Array` as the binary String it is, with a test that fails on the baseline.
- [ ] The "registering an ext type for Integer" tests in `packages/msgpack/test/factory.test.ts` (`:467`) pass `kernelInteger` as the unpacker, as the gem spec passes `method(:Integer)`.
