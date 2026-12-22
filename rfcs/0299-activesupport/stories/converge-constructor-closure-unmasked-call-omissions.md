---
title: "Converge the four call omissions unmasked by the constructor-closure fix"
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
- Rails `activesupport/lib/active_support/cache/entry.rb` opens `compressed`
  with `return self if compressed?`

## Acceptance criteria

- [ ] `compressed` calls `this.isCompressed()`.
- [ ] If a baseline row covers the omission, it is deleted and the mark tightened
      with `pnpm parity:api:calls:tighten`.

_Moved from RFC 0084, which RFC 0106 superseded with this story still open._
