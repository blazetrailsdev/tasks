---
title: "state-machines-activerecord has no internal names the gem lacks"
status: draft
updated: 2026-12-27
rfc: "0439-state-machines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api:extra --package state-machines-activerecord --json` lists three internal names the Ruby gem does not account for, while the committed mark says 0. The gate misses them because the mark file holds `{ "total": 0, "byFile": {} }` and not a number (`mark-readers-accept-a-row-of-the-wrong-shape`, RFC 0423). When that story lands, this package fails the gate.

- `isSchemaReadable` (`packages/state-machines-activerecord/lib/integrations/active-record.ts:676`, called at `:287`, `:534`, `:752`). The gem writes the check inline: `owner_class.connected? && owner_class.table_exists?` (`vendor/state-machines-activerecord/v0.305.0/lib/state_machines/integrations/active_record.rb:923` and `:1140`).
- `includeAttributeQuery` (`active-record.ts:82`), a helper that defines the attribute's query method on the class.
- `attribute=` (`packages/state-machines-activerecord/lib/integrations/active-record/state-guard.ts:87`). This one is a real gem method, `def attribute=(attr_name, value)` (`.../integrations/active_record/state_guard.rb:121`), so either the port's placement or the extractor's reading of that nested module is wrong.

## Acceptance criteria

- [ ] `isSchemaReadable` is folded into its callers in the shape of `active_record.rb:923` and `:1140`.
- [ ] `includeAttributeQuery` is removed or folded into the Rails-named method that needs it.
- [ ] `attribute=` pairs with `state_guard.rb:121`.
- [ ] The package's `extra-surface-internal-mark.json` is the number 0, and `pnpm parity:api:extra:gate` passes with it.
