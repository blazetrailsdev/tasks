---
title: "a-memo-guard-and-a-nullish-default-read-as-arms"
status: draft
updated: 2026-12-27
rfc: "0332-parity"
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

These getters read as an arm mismatch because of how TypeScript spells a Ruby memo or default:

- `@x ||= …` on a class, written as an own-property guard: `full_sanitizer`, `link_sanitizer`, `safe_list_sanitizer` (`packages/actionview/lib/helpers/sanitize-helper.ts:103`, `:110`, `:117` against `vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/sanitize_helper.rb:186`, `:196`, `:206`); `Initializable#initializers` twice (`packages/trailties/lib/initializable.ts:190`, `:268` against `vendor/rails/v8.1.4.1/railties/lib/rails/initializable.rb:113`, `:108`); `Blob#key` (`packages/activestorage/lib/app/models/active-storage/blob.ts:322` against `vendor/rails/v8.1.4.1/activestorage/app/models/active_storage/blob.rb:191`); `state_machines` (`packages/state-machines/lib/extensions.ts:21` against `vendor/state-machines/v0.306.0/lib/state_machines/extensions.rb:19`).
- a ternary or guarded return written as `??`: `I18n::Config#locale` (`packages/i18n/lib/config.ts:33` against `vendor/i18n/v1.14.8/lib/i18n/config.rb:9`); `Machine.renderer` (`packages/state-machines/lib/machine/class-methods.ts:120` against `vendor/state-machines/v0.306.0/lib/state_machines/machine/class_methods.rb:108`); `FailureApp.default_url_options` (`packages/devise/lib/failure-app.ts:103` against `vendor/devise/v5.0.4/lib/devise/failure_app.rb:34`).

The skeleton is folded in `foldSkeletonTokens` (`packages/parity/lib/api-compare/compare.ts`).

## Acceptance criteria

- Each pair above is folded by the comparer where the two forms behave the same, or converged in the port where they do not.
- A test covers each fold, and shows that a real extra arm in the same body is still reported.
