---
title: "A literal constant cannot carry a @noRailsEquivalent receipt, forcing private as the only remedy"
status: draft
updated: 2026-09-06
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A module-level `export const NAME = <literal>` can now carry `@noRailsEquivalent`:
`extractFileConstantReceipts` (`packages/parity/lib/api-compare/extract-ts-api.ts:7110-7124`,
trails#8977) records it and `collectTaggedEntries` reads it (`extra-surface.ts:848`).

A public `static readonly NAME = <literal>` still cannot. `extractFileConstants` (`:7060-7082`) counts it
as surface, but the receipt reader visits variable statements only. `Entry_::S_IF_DOOR`
(`vendor/ruby/v3.3.11/lib/fileutils.rb:2153`), a public Ruby constant, is therefore still
`private static readonly` in `packages/ruby-compat/lib/file-utils.ts:213` just to stay off the surface.

## Acceptance criteria

- `extractFileConstantReceipts` reads the tag on a public `static readonly` literal, with a test beside
  the `export const` one.
- `Entry_::S_IF_DOOR` is public again with its receipt, and `pnpm parity:api:extra:gate` stays green.
