---
title: "range-new-raises-bad-value-for-range"
status: in-progress
updated: 2026-12-30
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12064
claim: "2026-12-30T05:17:33Z"
assignee: "range-new-raises-bad-value-for-range"
blocked-by: null
closed-reason: null
---

## Context

`new Range(begin, end)` (`packages/ruby-compat/lib/range.ts:107`) assigns its arguments. The `<=>` check is in
`rangeInit` (`:581`), which only `Marshal`'s loader calls. MRI's `range_initialize`
(`vendor/ruby/v3.3.11/range.c:101`) calls `range_init` (`:47-64`), which raises.

    Range.new(0, "")            # ArgumentError: bad value for range
    Range.new(0, Float::NAN)    # ArgumentError: bad value for range

trails builds both, and `ActiveSupport::MessagePack` packs them and reads them back through `readRange`, where Ruby raises.

Found by the msgpack parity rig (RFC 0195, `pnpm fuzz:msgpack`). The boundary with this story's id in
`packages/msgpack/parity/boundaries.ts` explains it to the fuzzer, and its cases in
`packages/msgpack/parity/corpus/` carry the gem's bytes.

## Acceptance criteria

- [ ] The constructor raises `ArgumentError` ("bad value for range") where MRI does, through `rangeInit` if the frozen-instance and subclass arms allow it.
- [ ] Integer endpoints skip `<=>`, as MRI's do. The PR body says what the check costs on a hot caller.
- [ ] Tests cover incomparable endpoints, NaN, and beginless and endless ranges.
- [ ] The boundary in `packages/msgpack/parity/boundaries.ts` is deleted, and the `boundary` field is removed from its corpus cases, which then assert the gem's bytes.
