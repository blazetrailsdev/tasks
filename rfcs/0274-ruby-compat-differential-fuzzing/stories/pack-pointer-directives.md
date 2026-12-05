---
title: "Array#pack / String#unpack: the p and P pointer directives"
status: in-progress
updated: 2026-12-05
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11164
claim: "2026-12-05T18:05:50Z"
assignee: "grapheme-clusters-port-mri-grapheme-rules"
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/lib/array.ts` `pack` / `packUnpackInternal` now port every
directive of `vendor/ruby/v3.3.11/pack.c` except the pointer directives: `P` / `p`
in `pack_pack` (`pack.c:700-727`) write a C `char *` address and register the
String in the result's `associates`, and `unpack` (`pack.c:1549-1585`) reads it
back through `associated_pointer`, raising `ArgumentError` "no associated pointer"
for an address not in that list. Both still reach `unknown_directive`.
Surfaced while porting `pack-unported-directives`.

## Acceptance criteria

- [ ] `[nil].pack("p")` / `pack("P")` answer `sizeof(char *)` NUL bytes and
      `unpack("p")` / `unpack("P")` of NUL bytes answers `[nil]`, as MRI does.
- [ ] A packed String round-trips through `unpack("p")` / `unpack("P")` of the
      same result, and any other non-NUL address raises "no associated pointer",
      or the operator rules the address arm PERMANENT.
- [ ] `p` and `P` are added to `fuzz/specs/array-pack.ts` for the nil arm and
      match 2,000 cases at seed 5.
