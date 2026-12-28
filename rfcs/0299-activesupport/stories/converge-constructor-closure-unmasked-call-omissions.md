---
title: "Cache::Entry#compressed calls the compressed? predicate"
status: draft
updated: 2026-08-14
rfc: "0299-activesupport"
cluster: null
packages:
  - "activesupport"
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Four call omissions were baselined when the call-set closure stopped walking
into a same-file `constructor`. Three have converged since, as read on
2026-12-22: `Duration.build` calls `include?`, `HashWithIndifferentAccess#merge`
calls `update`, and `AbstractRenderer#local_variable` calls `File.basename`.

One is left. `Entry#compressed` tests the field where Rails calls the predicate:

- trails `packages/activesupport/lib/cache/entry.ts:114` is
  `if (this._compressed) return this;`
- Rails `vendor/rails/v8.1.4.1/activesupport/lib/active_support/cache/entry.rb:77`
  is `return self if compressed?`

No baseline row under `packages/activesupport/parity/` covers it any more.

## Acceptance criteria

- [ ] `compressed` calls `this.isCompressed()`.
- [ ] No baseline row is added.

## Verification

In trails: `pnpm parity:api:calls`, and
`pnpm vitest run packages/activesupport/test/cache/cache-entry.test.ts`.

_Moved from RFC 0084, which RFC 0106 superseded with this story still open._

## Re-checked 2026-12-27

Against trails `dfe898c189`. Where this note and the text above disagree, this note is current.

Still open: `packages/activesupport/lib/cache/entry.ts:114` returns early with `if (this._compressed) return this;`.
