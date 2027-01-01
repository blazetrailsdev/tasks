---
title: "models-dump-belongs-to-avoids-active-record-names"
status: in-progress
updated: 2027-01-01
rfc: "0478-app-parity-on-large-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12139
claim: "2026-12-31T23:51:40Z"
assignee: "app-parity-matches-range-and-byte-defaults"
blocked-by: null
closed-reason: null
---

## Context

`ar models:dump` names a `belongsTo` after its column with `_id` removed
(`packages/activerecord-cli/lib/model-codegen.ts`, the `belongsToBase` local in `planModels`), and does not check
the name against Active Record's own methods. A `transaction_id` column gives
`this.belongsTo("transaction")`, which raises "You tried to define an association named transaction…" when the
model loads: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/associations/builder/association.rb:25-30`,
ported in `packages/activerecord/lib/associations/builder/association.ts:70`. `association_id` and `attribute_id`
do the same. trails#12126 fixed the inverse side (`hasOne` / `hasMany`), found in its review.

The fallback used for a repeated name, the camelized column (`transactionId`), is also the name of the
column's own attribute, so it is not a safe name to fall back to here.

## Acceptance criteria

- A foreign key column whose name without `_id` is a name `Base.isDangerousAttributeMethod` refuses gives a
  `belongsTo` with a different name, plus the `foreignKey` and `className` it then needs.
- The name chosen is neither the name of a column's attribute nor that of another association of the model.
- A test loads the dumped model and joins the association.
