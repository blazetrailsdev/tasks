---
title: "parity: method-order manifest should place == and inspect at their Rails position"
status: draft
updated: 2026-12-19
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`rails-file-structure-method-order` (manifest `packages/parity/eslint/rails-file-structure-method-order.json`) omits operator and `inspect` members such as `==` and `inspect`. Unmapped members are forced after the mapped block, so `packages/activemodel/lib/attributes/normalization.ts` must keep `equals`/`inspect` below the private `normalize`. Rails declares `==`, `eql?`, `hash`, `inspect`, then private `instance_variables_to_inspect`, `normalize` (`vendor/rails/v8.1.4.1/activemodel/lib/active_model/attributes/normalization.rb:171-198`). Seen in trails#11572: the lint autofix reverted a Rails-order reorder.

## Acceptance criteria

- [ ] The manifest maps `==` to `equals` and keeps `inspect` (and other operator names per docs/ruby-ts-conventions.md) in their Rails position.
- [ ] `NormalizedValueType` members in normalization.ts are in Rails order and the lint stays clean.
