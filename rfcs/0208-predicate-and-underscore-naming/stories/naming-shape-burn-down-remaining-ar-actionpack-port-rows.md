---
title: "naming-shape-burn-down-remaining-ar-actionpack-port-rows"
status: in-progress
updated: 2026-12-01
rfc: "0208-predicate-and-underscore-naming"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#10977
claim: "2026-12-01T18:40:05Z"
assignee: "naming-shape-burn-down-remaining-ar-actionpack-port-rows"
blocked-by: null
closed-reason: null
---

## Context

Story `naming-shape-burn-down-ar-actionview-actionpack-invented` took actionview to 1 and actionpack to 4 `invented` rows and activerecord from 70 to 30. It did this with two labeller changes (class-body `@ivar` assignments recorded as `classIvars`; host-interface includers resolved across gems) and a set of deletions, TS-private changes and receipts. Each remaining row below needs a port change, not a labeller fix. `pnpm parity:api:naming-shape --list <pkg> invented` lists them (2026-12-01):

- activerecord `_registerBase` ×6 (`asynchronous-queries-tracker.ts`, `abstract/database-statements.ts`, `internal-metadata.ts`, `query-cache.ts`, `schema-dumper.ts`, `schema-migration.ts`): zero-import slot setters. Root CLAUDE.md § "Call-time constant resolution" says every slot has converged onto a namespace seat, so these should read `ActiveRecord.Base` at call time.
- `autosave-association.ts` `_registerAssociationBuilderExtension`: Rails does `Associations::Builder::Association.extensions << AssociationBuilderExtension` at module level (`activerecord/lib/active_record/autosave_association.rb`).
- `associations/association.ts` `_targetStore`, `_loadedStore`, `_writeTargetStore`; `collection-association.ts` `_targetStore`: these are Rails' `@target` / `@loaded`, which collide with the `target` / `isLoaded` readers.
- `relation.ts` `_loadResult`, `_fromLimitedIds`, `_isDeferredDistinctPkSubquery`, `_buildDeferredDistinctPkInlineSubquery`, `_materializeDistinctPkIds`; `relation/query-methods.ts` `_fromLimitedIds`; `relation/delegation.ts` `_isRecordsSynchronous`; `relation/batches/batch-enumerator.ts` `_generator`.
- `base.ts` `_afterCommitJobs`; `model-schema.ts` `_returningColumnsForInsertCache`; `type/serialized.ts` `_coderLoadsAsync`.
- `_columnMethodNames` (`abstract-adapter.ts`, `abstract-mysql-adapter.ts`, `postgresql-adapter.ts`); `_regtypeOids` (`postgresql-adapter.ts`, `postgresql/quoting.ts`).
- `abstract/schema-definitions.ts` `_usesLegacyReferenceIndexName`, `_skipValidateOptions`: these are Rails option keys `:_uses_legacy_reference_index_name` / `:_skip_validate_options` (`migration/compatibility.rb`). The labeller should pair an options-interface key with the Rails option symbol.
- `attribute-methods.ts:195` `_dangerousAttributeMethods`: this is `@dangerous_attribute_methods` (`attribute_methods.rb:30-38`), a classIvar, but it is typed as a non-static host-interface member.
- actionview `renderer/abstract-renderer.ts` `ViewContext._layoutFor`: this is `Context#_layout_for` / `RenderingHelper#_layout_for` (`context.rb:27`, `rendering_helper.rb:207`). Type `ViewContext` from `ActionView::Base` rather than redeclaring the member.
- actionpack `routing/route-set.ts` `RouteSet#_withRoutes` / `#_routesContext`: these delegate to `UrlFor` (`url_for.rb:232-241`), which Rails' `RouteSet` does not have.
- actionpack `action-controller/renderer.ts` `RendererController._routes` and `abstract-controller/trailties/routes-helpers.ts` `RoutesHelpersClassMethods._routes`: these structural types re-declare `AbstractController::UrlFor::ClassMethods#_routes` (`abstract_controller/url_for.rb`).

## Acceptance criteria

- [ ] Each row is converged: renamed to its Rails name, folded into the Rails method, made TS-private, or (only where there is no Rails counterpart) receipted `@internal` + `@noRailsEquivalent PERMANENT|CONVERGEABLE`.
- [ ] `--list` reports `invented 0` for activerecord, actionview and actionpack.
