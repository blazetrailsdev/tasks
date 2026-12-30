---
title: "A String subclass key and an equal String are one Hash key"
status: in-progress
updated: 2026-12-30
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12064
claim: "2026-12-30T05:17:31Z"
assignee: "string-subclass-key-finds-the-equal-string"
blocked-by: null
closed-reason: null
---

## Context

A String subclass instance and an equal String are the same Hash key and the same
Set member in Ruby: `rb_str_hash` and `rb_str_eql`
(`vendor/ruby/v3.3.11/string.c:3629`, `:3773`) do not look at the class. Ruby
3.3.11 with activesupport 8.1.4.1:

- `Set.new(["a", ActiveSupport::SafeBuffer.new("a")]).size` is 1
- `{ ActiveSupport::SafeBuffer.new("a") => 1 }["a"]` is 1

trails answers 2 and `undefined`. `Hash#hashStlikeLookup`
(`packages/ruby-compat/lib/hash.ts`) answers a `string` key as itself unless the
hash holds a `Uint8Array` key, and looks for an equal `string` only when the key
is a `Uint8Array`. A `StringSuperclass` instance has `eql` and `hash`
(`packages/ruby-compat/lib/string/method-table.ts:108-109`), but no lookup that
crosses to a primitive reaches them. The empty binary String and an empty
SafeBuffer are also one key in Ruby and two in trails.

Found by the msgpack parity rig (RFC 0195, trails#11972): a Set packs one more
member than Rails' does (ext 12).

## Acceptance criteria

- [ ] Both lines above answer 1, in either insertion order, and the stored key is
      the first one, as in Ruby.
- [ ] An ASCII binary String and an equal SafeBuffer are one key.
- [ ] A ruby-compat test pins each, and fails before the fix. `Hash#[]` with
      `string` keys only is not measurably slower.
- [ ] The boundary in `packages/msgpack/parity/boundaries.ts` with this story's id
      is deleted, with the `boundary` fields of its corpus cases.
