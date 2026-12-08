---
title: "views-assert-singular-associations-loaded"
status: draft
updated: 2026-12-08
rfc: "0189-activerecord-surfaced-deviations"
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

A TSE view cannot `await` a singular association reader, so trails views are
typed as if every `belongs_to` / `has_one` reader were loaded (`Loaded<T>` in
`packages/trails-tsc/lib/plugins/tse.ts` `scopeTypes`), and
`SingularAssociation#reader` (`packages/activerecord/lib/associations/singular-association.ts`,
`raiseIfRenderingView`) raises `StrictLoadingViolationError` naming the
controller fix when a view reads one that is not loaded. `Template#render`
(`packages/actionview/lib/template.ts`) marks rendering through an
`IsolatedExecutionState.fork` keyed `action_view_rendering_template`.

Rails has neither: its reader lazy-loads synchronously
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/associations/singular_association.rb`
`reader`), and the closest Rails mechanism is `strict_loading`
(`core.rb` `strict_loading!`, `association.rb` `violates_strict_loading?`).

## Acceptance criteria

- The view-time check converges onto Rails' `strict_loading` machinery
  (`violates_strict_loading?` / `strict_loading_violation!` with the
  reflection's `strict_loading_violation_message`), or the operator rules the
  view arm PERMANENT and both `CONVERGEABLE views-assert-singular-associations-loaded`
  receipts become `PERMANENT`.
