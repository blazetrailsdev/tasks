---
title: "devise test app: the Rails 7.0 config arms set their keys without casts"
status: in-progress
updated: 2026-12-11
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11341
claim: "2026-12-11T01:02:31Z"
assignee: "devise-engine-autoloads-app-controllers"
blocked-by: null
closed-reason: null
---

## Context

Two lines of devise's test application are typed with a cast because the
config key or value belongs to a Rails version trails does not mirror
(`Trails.RAILS_VERSION` is 8.0.5.2, so both arms are never taken):

- `packages/devise/test/trails-app/config/environments/test.ts:18`:
  `this.config.actionDispatch.showExceptions = false as never;`, the `else`
  arm of `vendor/devise/v5.0.4/test/rails_app/config/environments/test.rb:27-31`
  (`config.action_dispatch.show_exceptions = false` before Rails 7.1).
  `showExceptions` is typed `"all" | "rescuable" | "none"`
  (`packages/trailties/lib/trailties/action-dispatch.ts:27`).
- `packages/devise/test/trails-app/config/application.ts:26-30`:
  `(this.config.activeRecord as { legacyConnectionHandling?: boolean }).legacyConnectionHandling = false;`,
  from `vendor/devise/v5.0.4/test/rails_app/config/application.rb:43-47`
  (`config.active_record.legacy_connection_handling = false` on Rails 7.0).

Both were disclosed in trails#11289 and left in place.

## Acceptance criteria

- Neither line carries a cast. Either the config types admit what Rails
  admits at those keys (`show_exceptions` accepted `true` / `false` through
  Rails 7.0, `actionpack/lib/action_dispatch/middleware/show_exceptions.rb`;
  `legacy_connection_handling` is a removed `active_record` setting), or the
  operator rules the two version arms are dropped with the Rails versions
  they serve, and the ruling is recorded in `packages/trailties/CLAUDE.md`
  beside "A ported gem's Rails-version probe reads the mirrored version".
- `packages/devise/test/trails-app/boot.trails.test.ts` still passes.
