---
title: "pathname-has-no-eql-or-hash"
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
claim: "2026-12-30T05:17:28Z"
assignee: "pathname-has-no-eql-or-hash"
blocked-by: null
closed-reason: null
---

## Context

`Pathname` (`packages/ruby-compat/lib/pathname.ts:29`) has `equals` but no `eql`, so two equal Pathnames are not `eql?`.
MRI defines `eql?` as `path_eq` and `hash` as `path_hash`
(`vendor/ruby/v3.3.11/ext/pathname/pathname.c:1514-1518`, `:139`, `:200`).

    Set.new([Pathname("a"), Pathname("a")]).size    # MRI: 1    trails: 2

ActiveSupport's MessagePack ext type 12 then packs two members where the gem packs one.
`rational-and-complex-have-no-eql` is the same gap for two other classes.

Found by the msgpack parity rig (RFC 0195, `pnpm fuzz:msgpack`). The boundary with this story's id in
`packages/msgpack/parity/boundaries.ts` explains it to the fuzzer, and its cases in
`packages/msgpack/parity/corpus/` carry the gem's bytes.

## Acceptance criteria

- [ ] `Pathname#eql` and `Pathname#hash` mirror `path_eq` and `path_hash`.
- [ ] A test covers `Set` members and a `Hash` key.
- [ ] The boundary in `packages/msgpack/parity/boundaries.ts` is deleted, and the `boundary` field is removed from its corpus cases, which then assert the gem's bytes.
