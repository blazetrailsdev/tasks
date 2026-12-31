---
title: "flipper: Memory stores ruby-compat's Set for every set gate"
status: in-progress
updated: 2026-12-31
rfc: "0407-flipper-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12130
claim: "2026-12-31T18:29:47Z"
assignee: "flipper-memory-adapter-one-set-class"
blocked-by: null
closed-reason: null
---

## Context

`Memory#enable` and `Memory#disable` store a native `globalThis.Set` for a
set-type gate (`packages/flipper/lib/adapters/memory.ts:149-157`, `:190-199`),
while `defaultConfig` and `features` (`memory.ts:77`) use ruby-compat's `Set`.
So one gate's value changes class once it has been enabled, and a reader that
calls a `Set` method Ruby has (`freeze`) fails on only one of the two.

Ruby keeps one class throughout: `gates[gate.key] | [thing.value.to_s]`
(`vendor/flipper/v1.5.1/lib/flipper/adapters/memory.rb:98`), and the matching
`-` in `disable`. The ActiveRecord adapter had the same mix, fixed in
trails#12069.

## Acceptance criteria

- [ ] `Memory#enable` and `Memory#disable` store ruby-compat's `Set` for a set
      gate, the class `defaultConfig` returns, for `memory.rb`'s `|` and `-`.
- [ ] A test checks that a gate's value has one class before and after an
      enable, and it fails on the current code.
- [ ] The shared adapter examples still pass for `Memory`.
