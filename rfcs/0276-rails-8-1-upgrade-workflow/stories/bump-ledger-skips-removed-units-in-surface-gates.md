---
title: "The bump ledger's removed skip covers class-path, extra-surface, rails-private lints and the ledgered test gates"
status: in-progress
updated: 2026-12-08
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11273
claim: "2026-12-08T18:37:23Z"
assignee: "bump-ledger-skips-removed-units-in-surface-gates"
blocked-by: null
closed-reason: null
---

## Context

The v8.1.4.1 flip (branch `bump-dry-run-candidate-arms-tested-3598`, story
`flip-the-rails-ref-to-v8-1-4-1`) re-ran the dry run on 2026-12-08
(`vendor/rails/bump-ledger/reports/rails-v8.0.5.2-v8.1.4.1.2026-12-08.json`)
and seeded the ledger (991 pair rows, 198 test rows; ledger gate green). With
the seed ledgered, these gates are still red on units whose Rails source 8.1
**removed or moved**, which the ledger's `removed` skip does not reach:

- Class-path table gate (`packages/parity/lib/api-compare/class-paths.ts --check`):
  11 walked exports now pair no Ruby class — `AzureStorageService`
  (`activestorage/lib/active_storage/service/azure_storage_service.rb`, gone in
  8.1), `Normalization` / `ClassMethods` / `NormalizedValueType`
  (`active_record/normalization.rb` → `active_model/attributes/normalization.rb:151`),
  `ExplainSubscriber`, `AbstractPool`, `LoadInterlockAwareMonitorMixin` /
  `ThreadLoadInterlockAwareMonitor`, activejob `Timezones` / `Translation`,
  trailties' test-unit `PluginGenerator`; plus stale `constants*.generated.ts`.
- Extra-surface ratchet (`lint-extra-surface-ratchet.ts`): activerecord novel
  0 → 6, total 0 → 27; arel total 0 → 1 (141 rows already skipped).
- `blazetrails/unbacked-internal-needs-receipt` after the rails-private
  manifest regenerates at 8.1: a removed Rails-private method's `@internal`
  reds any touched file (e.g. `postgresql/quoting.ts` `lookupCastType`, which
  is why that file's stale `@inventedArm try` on `lookupCastTypeFromColumn`
  was left in place).
- `blazetrails/rails-deprecated-jsdoc` after the deprecation manifest
  regenerates at 8.1: `HashConfig#pool` (`database-configurations/hash-config.ts:47`)
  reds Lint (activerecord) on trails#11259, because 8.1 makes `pool` a
  deprecated alias of `max_connections`
  (`activerecord/lib/active_record/database_configurations/hash_config.rb:73-85`),
  a ledgered drift pair whose port is burn-down work.
- Query Parity (diff) has no ledger arm: 18 fixtures (ar-38 … ar-158,
  arel-02, arel-42..45) differ on trails#11259 because two ledgered drift
  pairs changed in 8.1 — SQLite quotes booleans `TRUE` / `FALSE`, and Arel's
  table alias is written `"posts" AS "user_posts"`. Either the gate reads the
  ledger, or those two pairs are converged before the flip.
- Test comparison / assertion-mismatch ratchets: still red ledgered
  (297 rows skipped; arel assertion-value-mismatch +5).
- `to_time_preserves_timezone` (`active-support.ts`, call-mismatches `warn`):
  8.1's body (`activesupport/lib/active_support.rb:124-137`) warns and keeps an
  ivar, and 8.1 deletes `DateAndTime::Compatibility.preserve_timezone`; the
  trails `date-and-time-compatibility.test.ts` is the 8.0 file driving that
  setting, so converging the pair needs that test file's burn-down.

## Acceptance criteria

- `AzureStorageService` stays ported: Rails 8.1 deletes
  `azure_storage_service.rb`, but RFC 0265 keeps the service as a trails
  extension (`activestorage-azure-rails-8-1-extension-marker`, which lands
  its `@noRailsEquivalent PERMANENT` receipt after the flip). The skip must
  hold it until then; nothing here deletes or moves it.
- A ledgered `removed` (or file-removed) unit is skipped by the class-path
  gate, the extra-surface ratchet and the rails-private / unbacked-internal
  lints, as it is by the call gates; the dry run's ledgered pass reports them
  green.
- The ledgered test comparison and assertion-mismatch ratchets are green, or
  each remaining row is named for the flip with its fix.
- The flip's dry run is re-run and reports no red outside the ledger except
  rows the flip fixes.
