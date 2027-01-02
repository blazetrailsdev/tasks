---
title: "A written receipt deduped behind its mixin copy escapes every extra-surface gate"
status: in-progress
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: calls-and-receipts
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12203
claim: "2027-01-02T01:31:47Z"
assignee: "attribute-on-load-include-to-hook-target-class"
blocked-by: null
closed-reason: null
---

## Context

`collectTaggedEntries` (`packages/parity/lib/api-compare/extra-surface.ts:770`) dedupes by
(package, tsFile, name) with first-push-wins. A mixin property's copy of a written tag
carries `noRailsEquivalentInherited: true` and is pushed from the host class or module
first. That means the WRITTEN tag on the file function is dropped, and the entry that
survives is marked `inherited`.

Found in #8014. `model-schema.ts` `loadSchemaFromAdapter` and `connection-handling.ts`
`adapterClassSync` both surface only as `inherited: true` entries (checked with
`collectTaggedEntries(ts)` over `output/ts-api.json`). Inherited entries are excluded
from `tagged.total`, from `gateStale`, from `gateRedundant` and from the permanence
classification (`gateUnclassified`). So these written receipts are never judged by any
of the four gates. `adapterClassSync` has since been
deleted; `loadSchemaFromAdapter` (`packages/activerecord/lib/model-schema.ts:546`) is the example left.

## Acceptance criteria

- When a written tag and a `noRailsEquivalentInherited` copy share a key, the written
  entry wins the dedup (`inherited` unset).
- A regression test in `extra-surface.test.ts` (a mixin object copying a tagged file
  function) fails on baseline.
- Any receipts this newly exposes as stale, redundant or unclassified are fixed, not
  allowlisted.

## Re-checked 2026-12-27

Checked on trails main at dfe898c189. Still first push wins (`packages/parity/lib/api-compare/extra-surface.ts:770-794`), and classes and modules are pushed before file functions (`:843`).

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

`collectTaggedEntries` (`packages/parity/lib/api-compare/extra-surface.ts`) still keeps the first entry for a key and returns early for the rest.
