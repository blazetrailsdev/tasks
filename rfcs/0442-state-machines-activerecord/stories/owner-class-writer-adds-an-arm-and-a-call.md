---
title: "owner-class-writer-adds-an-arm-and-a-call"
status: draft
updated: 2026-12-27
rfc: "0442-state-machines-activerecord"
cluster: null
packages: []
deps: []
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

Uncovered by `compare-a-set-accessor-with-its-ruby-writer`, which pairs a Ruby `x=` with its `set x` accessor and the two halves of a get/set pair apart. Before it these bodies were in no arms row. List them with `pnpm parity:api:arms:report`. Line numbers are from that PR.

`MachineMethods#owner_class=`: `packages/state-machines-activerecord/lib/integrations/active-record.ts:184` against `vendor/state-machines-activerecord/v0.305.0/lib/state_machines/integrations/active_record.rb:475`.

Ruby calls `super.tap` and then includes `RefusalReset` and `ForceState`, installs the guard and registers the integer type. The port also calls `includeAttributeQuery(klass, attribute)` (`:83`, receipted against `machine-predicate-reaches-the-generated-attribute-predicate`) and extends `SchemaDefaults` behind an `if` Ruby does not have (`:190`).

## Acceptance criteria

- The `SchemaDefaults` arm and the `includeAttributeQuery` call are gone from the accessor.
- `pnpm parity:api:arms:report` lists none of the pairs above, or the arm left over carries an `@inventedArm` receipt whose language limit is stated in the PR.
