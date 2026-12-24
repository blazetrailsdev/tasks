---
title: "Fact index: extraction records accessors, token-tag receipts, class lines and @internal apart from visibility"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "The operator dropped the second parity engine on 2026-12-24 (tasks#468, RFC parity-one-stack). The gates stay where they are and are improved in place."
---

## Context

The fact index adapter (`packages/parity/lib/engine/index/from-manifests.ts`, trails#11295) builds facts from today's `ts-api.json` / `rails-api.json`, and three facts the RFC § 1 table promises are not in those manifests:

- **Accessors.** `extract-ts-api.ts:6038-6061` emits a getter as a plain `MethodInfo` with none of `reader` / `writer` / `attributeReader`, so a getter is indistinguishable from a zero-argument method. `MemberKind` in `lib/engine/index/facts.ts` is `"method" | "constant"` for that reason.
- **Receipts on token-only tags.** `MethodInfo.inventedArms` and `missingRailsNames` hold only the token or name (`invented-arm-tags.ts` `inventedArmsIn`), and `perf` is a boolean. `@inventedArm x — CONVERGEABLE story` and `@perf 2x — PERMANENT` therefore produce no `receipt` row. The `ReceiptFact` doc records the limit.
- **Class lines.** `ClassInfo` has no `line`, so a `class` row's `line` is `null`.
- **`@internal` on non-public members.** `MethodInfo.internal` is also set by visibility (`extract-ts-api.ts:1348`), so a private/protected member's real `@internal` tag cannot be told apart. The adapter records `internal` only on public TS members.

## Acceptance criteria

- [ ] The TS extraction that `parity-fact-index-ts-facts-from-one-program` builds records, per member, an accessor kind (`get` / `set`) distinct from a method.
- [ ] It records each tag's full text (or its `PERMANENT` / `CONVERGEABLE <story>` token) for `@inventedArm`, `@missingRailsName` and `@perf`, so the index has a `receipt` row for each.
- [ ] It records a declaration line for every class and module, and the `@internal` JSDoc tag separately from visibility.
- [ ] `MemberKind` gains `"accessor"`, and the limits documented on `MemberKind`, `TagFact` and `ReceiptFact` in `lib/engine/index/facts.ts` are removed.
- [ ] Unit tests cover a getter/setter pair, a receipted `@inventedArm`, and a protected member with and without `@internal`.
