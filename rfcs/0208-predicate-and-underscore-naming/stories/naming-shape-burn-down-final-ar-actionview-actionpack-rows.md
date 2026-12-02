---
title: "naming-shape-burn-down-final-ar-actionview-actionpack-rows"
status: in-progress
updated: 2026-12-02
rfc: "0208-predicate-and-underscore-naming"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#10998
claim: "2026-12-02T01:26:51Z"
assignee: "naming-shape-burn-down-final-ar-actionview-actionpack-rows"
blocked-by: null
closed-reason: null
---

## Context

`naming-shape-burn-down-remaining-ar-actionpack-port-rows` converged the `_registerBase` slots, the autosave builder extension, the association `@target` / `@loaded` stores and `_columnMethodNames`, and receipted the rows covered by ratified sections. These rows remain (`pnpm parity:api:naming-shape --list <pkg> invented`):

- activerecord `base.ts` `_afterCommitJobs`: Rails' `_after_commit_jobs` is a method the builder defines on the generated mixin (`activerecord/lib/active_record/associations/builder/association.rb:145-165`); `rails-api.json` does not record it, so the labeller cannot pair it.
- activerecord `attribute-methods.ts` `_dangerousAttributeMethods`: `@dangerous_attribute_methods` (`attribute_methods.rb:30-38`) is a classIvar, typed as a non-static host-interface member, so `isStatic` is false.
- activerecord `abstract/schema-definitions.ts` `_usesLegacyReferenceIndexName`, `_skipValidateOptions`: Rails option keys `:_uses_legacy_reference_index_name` / `:_skip_validate_options` (`migration/compatibility.rb`). The labeller should pair an options-interface key with the Rails option symbol.
- activerecord `type/serialized.ts` `_coderLoadsAsync` and `model-schema.ts` `_returningColumnsForInsertCache` (`@_returning_columns_for_insert`, `model_schema.rb:436-441`, whose camel spelling collides with the `_returningColumnsForInsert` method): receipted CONVERGEABLE against this story.
- actionview `renderer/abstract-renderer.ts` `ViewContext._layoutFor`: `Context#_layout_for` (`actionview/lib/action_view/context.rb:27`). Type `ViewContext` from `ActionView::Base` rather than redeclaring it.
- actionpack `routing/route-set.ts` `_withRoutes` / `_routesContext` (delegating to `UrlFor`, `action_dispatch/routing/url_for.rb:232-241`); `action-controller/renderer.ts` and `abstract-controller/trailties/routes-helpers.ts` `_routes`, structural re-declarations of `AbstractController::UrlFor::ClassMethods#_routes`.

## Acceptance criteria

- [ ] Each row above is converged (renamed, folded, TS-private, or paired by a labeller fix), and the two CONVERGEABLE receipts naming this story are gone.
- [ ] `--list` reports `invented 0` for activerecord, actionview and actionpack.
