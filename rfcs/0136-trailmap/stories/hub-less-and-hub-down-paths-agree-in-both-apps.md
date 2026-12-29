---
title: "trailmap: pages answer the same in both apps with no hub, or with the hub down"
status: draft
updated: 2026-12-29
rfc: "0136-trailmap"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

From the review of trailmap#309 (merged 2026-12-29 with these open). Since that PR `Hub` always has a pool, so "no hub configured" is decided by `hasHubDatabase()` (`config/database.ts`), but only some callers ask it.

- `app/models/repository.ts` `checkoutsOrNone` and `missingCheckout`, and `app/controllers/logs-controller.ts:26`, still rely on rescuing `ConnectionNotEstablished`. With no hub configured, the test helper renames the missing database to `undefined_<n>`. Where the local Postgres accepts the default login, the reviewer traced this to `NoDatabaseError`, a `StatementInvalid` that neither rescue catches. One attempt to reproduce it (a trust-auth Postgres named by `PGHOST`/`PGPORT`/`PGUSER`) did not fail.
- The `spawnChoices` docblock says these answer none "for the reason `Setting.findByKey` gives". `findByKey` argues against rescuing.
- With the hub configured but down, `Setting.findByKey` and `ownersOrNone` (`app/controllers/home-controller.ts`) raise. The twin rescues `ConnectionNotEstablished` (`rails/app/models/setting.rb` `find_by_key`, `rails/app/controllers/home_controller.rb` `index`), so `/` is a 500 here and an empty list there. CLAUDE.md requires one answer or an entry in `rails/DEVIATIONS.md`.
- `rails/app/models/ui_action.rb` `record` rescues only `ConnectionNotDefined`, which `connects_to` never leads to, so an unconfigured hub raises there and is ignored here.

Suggested direction: keep the raise. If `Setting` rescued a down hub, `ringo_base` would silently fall back to `RINGO_BASE`, and fleet controls could go to the wrong ringo.

## Acceptance criteria

- `checkoutsOrNone`, `missingCheckout` and `LogsController#index` return early when no hub is configured, and keep their rescue for a hub that is down. The docblock says so.
- `/`, `Setting.resolve`, `UiAction.record`, `/log` and the spawn picker give the same result in both apps with no hub, and with a hub that is down, or `rails/DEVIATIONS.md` records why not.
- Tests on each side cover both states.
