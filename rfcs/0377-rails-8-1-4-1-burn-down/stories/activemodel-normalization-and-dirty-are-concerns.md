---
title: "activemodel-normalization-and-dirty-are-concerns"
status: in-progress
updated: 2026-12-17
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11524
claim: "2026-12-17T01:51:07Z"
assignee: "activemodel-normalization-and-dirty-are-concerns"
blocked-by: null
closed-reason: null
---

## Context

`rails-8-1-4-1-activerecord-core-and-attributes-base-and-type-caster` needs `ActiveRecord::Attributes`
to `include ActiveModel::Attributes::Normalization`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/attributes.rb:8-10`) in place of
`include(Base, Normalization)` in `packages/activerecord/lib/base.ts`.

Tried: `extend(Attributes, Concern); include(Attributes, AttributeRegistration); include(Attributes, Normalization)`
in `packages/activerecord/lib/attributes.ts` and `include(Base, Attributes)` at base.rb:310's position.
It fails at load: `Normalization`'s `[included]` hook (`packages/activemodel/lib/attributes/normalization.ts`)
fires on `Attributes` itself (it is not a Concern, so nothing defers it), and includes `Dirty`, whose
`[included]` calls `base.attributeMethodSuffix` (`packages/activemodel/lib/dirty.ts`) — absent.

Rails: `Normalization` is `extend ActiveSupport::Concern` with an `included do` block
(`vendor/rails/v8.1.4.1/activemodel/lib/active_model/attributes/normalization.rb:6-10`), and
`Dirty` is a Concern that `include ActiveModel::AttributeMethods`
(`vendor/rails/v8.1.4.1/activemodel/lib/active_model/dirty.rb:124-125`), so its included block
always has `attribute_method_suffix`.

## Acceptance criteria

- [ ] `Normalization` is a Concern (`extend(Normalization, Concern)`), its included block deferred to the including class.
- [ ] `Dirty` includes `AttributeMethods` as dirty.rb:125 does.
- [ ] Including `Normalization` into another Concern module loads without error.
