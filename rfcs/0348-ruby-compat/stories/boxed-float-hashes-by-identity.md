---
title: "boxed-float-hashes-by-identity"
status: in-progress
updated: 2026-12-29
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12001
claim: "2026-12-29T02:06:12Z"
assignee: "boxed-float-hashes-by-identity"
blocked-by: null
closed-reason: null
---

## Context

`rbHash` (`packages/ruby-compat/lib/rb-hash.ts:20`) has no arm for a boxed `Number`, the port's whole-valued Float, so it
falls through to `rbObjHash`, the identity hash. `rbEql(rbDbl2num(1), rbDbl2num(1))` is `true`, but the two hashes
differ, which breaks the `hash` / `eql?` contract. MRI hashes a Float by value and `0.0` like `-0.0`
(`flo_hash` / `rb_dbl_hash`, `vendor/ruby/v3.3.11/numeric.c:1650-1662`).

    Set.new([1.0, 1.0]).size    # MRI: 1    trails (rbDbl2num): 2
    { 1.0 => :a }[1.0]          # MRI: :a   trails: a miss

It reaches further than a bare Float: `Duration#hash` hashes its value, so two equal Durations with a whole Float value
stay two Set members, and ActiveSupport's MessagePack ext type 12 packs both.

Found by the msgpack parity rig (RFC 0195, `pnpm fuzz:msgpack`). The boundary with this story's id in
`packages/msgpack/parity/boundaries.ts` explains it to the fuzzer, and its cases in
`packages/msgpack/parity/corpus/` carry the gem's bytes.

## Acceptance criteria

- [ ] Boxed whole Floats with the same value have the same `rbHash`, and `0.0` and `-0.0` hash alike.
- [ ] An Integer `1` and a Float `1.0` stay two keys (`eql?` is false).
- [ ] Tests cover `Set`, `Hash` lookup and a `Duration` member.
- [ ] The boundary in `packages/msgpack/parity/boundaries.ts` is deleted, and the `boundary` field is removed from its corpus cases, which then assert the gem's bytes.
