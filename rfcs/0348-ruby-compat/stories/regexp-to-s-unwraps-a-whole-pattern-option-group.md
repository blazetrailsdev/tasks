---
title: "regexp-to-s-unwraps-a-whole-pattern-option-group"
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
claim: "2026-12-30T05:17:23Z"
assignee: "regexp-to-s-unwraps-a-whole-pattern-option-group"
blocked-by: null
closed-reason: null
---

## Context

`rbRegToS` (`packages/ruby-compat/lib/regexp.ts:107`) wraps `re.source` as it is. MRI's `rb_reg_str_with_term`
(called from `rb_reg_to_s`, `vendor/ruby/v3.3.11/re.c:565-630`) first reads an option group that spans the whole pattern,
merges its options and drops the group. An empty JS pattern also has the source `(?:)`, where Ruby's is empty.

    Regexp.new("(?:a)").to_s      # MRI: (?-mix:a)     trails ("onig"): (?-mix:(?:a))
    Regexp.new("(?m:a)").to_s     # MRI: (?m-ix:a)     trails ("onig"): (?-mix:(?m:a))
    Regexp.new("").to_s           # MRI: (?-mix:)      trails ("onig"): (?-mix:(?:))

ActiveSupport's MessagePack ext type 16 writes this text, so the packed bytes differ, and a Regexp grows by one group
on every round trip.

Found by the msgpack parity rig (RFC 0195, `pnpm fuzz:msgpack`). The boundary with this story's id in
`packages/msgpack/parity/boundaries.ts` explains it to the fuzzer, and its cases in
`packages/msgpack/parity/corpus/` carry the gem's bytes.

## Acceptance criteria

- [ ] `rbRegToS(re, "onig")` answers MRI's text for the three cases above, and for a group that does not span the pattern (`(?:a)(?:b)`), which MRI keeps.
- [ ] A Regexp that is packed, unpacked and re-packed has the same bytes.
- [ ] The boundary in `packages/msgpack/parity/boundaries.ts` is deleted, and the `boundary` field is removed from its corpus cases, which then assert the gem's bytes.
