---
title: "Converge the _default_attributes reset points onto Rails' reload_schema_from_cache"
status: draft
updated: 2026-12-28
rfc: "0296-activerecord"
cluster: null
packages:
  - "activerecord"
deps:
  - cold-schema-construction-raises-decide-the-error-and-its-scope
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails' `ActiveRecord::Attributes::ClassMethods#define_default_attribute`
(`activerecord/lib/active_record/attributes.rb:277-291`) assigns straight into
the memoized `_default_attributes`
(`attributes.rb:241-252`), and that memo is dropped only by
`reload_schema_from_cache` (`attributes.rb:267-270`) — i.e. by
`reset_column_information`, not by an ordinary schema load. So in Rails a
`define_attribute` write survives the model's first column reflection.

trails (`packages/activerecord/lib/attributes.ts`, `_defaultAttributes`) rebuilds
the set from `columnsHash` plus the pending-modification replay every time the
`_cachedDefaultAttributes` memo is cleared, and trails clears it from more
places than Rails does — notably the post-reflection path in
`packages/activerecord/lib/model-schema.ts` (`applyColumnsHash` →
`resetDefaultAttributes`). An eager write made by `define_default_attribute`
before schema load is therefore silently dropped, where Rails keeps it. PR #6961
converged the two method bodies; this is the remaining divergence in the surface
they write into.

Same asymmetry shows up for `attribute_types[name] = cast_type`
(`attributes.rb:237`): trails' `attributeTypes()` memo is invalidated by the same
resets.

## Converged shape

Audit trails' `resetDefaultAttributes` / `reloadSchemaFromCache` call sites
against Rails' (`attributes.rb:267-270`, `model_schema.rb:553-568`,
`activemodel/lib/active_model/attribute_registration.rb:88-95`) and drop the
trails-only resets, so `_default_attributes` is invalidated exactly where Rails
invalidates it and an eager `define_default_attribute` write survives a first
schema load.

## Acceptance criteria

These assume the dependency below is settled. It may re-cut them.

- [ ] Building a model over a cold schema raises, with the error, message and exemptions that `cold-schema-construction-raises-decide-the-error-and-its-scope` records.
- [ ] `applyColumnsHash` no longer clears `_cachedDefaultAttributes` or `_attributeTypes`. The memo is dropped only at the Rails reset points.
- [ ] `_defaultAttributes` has no cold-schema replay arm. The `replayingOverColdSchema` flag goes with `enum-undeclared-type-raise-reads-no-cold-schema-replay-flag`, which owns its other reader in `enum.ts`.
- [ ] A test covers `defineAttribute` before the schema load surviving the load, and fails before the change.
- [ ] `pnpm parity:api:calls` and `:args` add no rows; parity deltas are non-negative.

## Owner decision (2026-10-08 blocked-story triage)

Constructing a model over a cold schema raises. Rewrite this story around that rule: `_defaultAttributes` can then no longer be memoized before the columns land, so the trails-only reset in `applyColumnsHash` can go.

## Re-checked 2026-12-27

Against trails `dfe898c189`. Where this note and the text above disagree, this note is current.

This story still waits. Its dependency, `cold-schema-construction-raises-decide-the-error-and-its-scope`, is blocked on an operator decision: which error a cold `new` raises, whether an abstract model or one with no connection is exempt, and what the other sync readers answer. The wait is now that `deps` edge and not a `blocked-by` reason.

Nothing in `packages/activerecord/lib` raises on a cold schema yet. The dependency decides and plans; it does not add the raise. No other story does either, so the raise is in this one unless the re-cut moves it. The size is unset for the same reason: the dependency also has to plan a warm step for the test models that are built cold, and it counted 76 such files.

What is still there: `applyColumnsHash` (`packages/activerecord/lib/model-schema.ts:502-540`) clears `_cachedDefaultAttributes` and `_attributeTypes`, and `_defaultAttributes` in `packages/activerecord/lib/attributes.ts` still has a cold-schema replay arm (`replayingOverColdSchema`). Delete both once the raise is in. `loadSchemaFromAdapter` stays async (`model-schema.ts:546`).

Read the close reason of `load-schema-bang-resets-memos-through-an-invented-apply-columns-hash` first. On 2026-10-18 the operator closed that related story as not worth pursuing. This one was kept because a `define_attribute` write made before the first load is lost here and kept in Rails (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/attributes.rb:290`). Start with a test that shows the loss. If it no longer happens, close this story as `FALSIFIED:`.
