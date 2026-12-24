---
title: "ts-plugin-reads-time-zone-aware-attributes"
status: done
updated: 2026-12-24
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11786
claim: "2026-12-24T03:01:56Z"
assignee: "build-watch-survives-a-failed-boot-eager-load"
blocked-by: null
closed-reason: null
---

## Context

`trails build` types a schema's datetime columns by the application's `timeZoneAwareAttributes`,
read from `config/application.ts` and `config/initializers` by `loadTimeZoneAwareAttributes`
(`packages/activerecord-cli/lib/tsc-wrapper/cli.ts`) and passed to `createArModelsPlugin`. The
editor's `appModelsPlugin` (`packages/activerecord-cli/lib/ts-plugin.ts`) passes no
`timeZoneAwareAttributes`, so in an application (a plugin root has no `config/application.ts`) the
editor can type a datetime attribute differently from the build
(`packages/activerecord-cli/lib/type-virtualization/synthesize.ts:259`). Read in the code, not
reproduced in an editor. Rails: `time_zone_aware_attributes`,
`vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb`.

## Acceptance criteria

- The ts-plugin types datetime attributes with the application's `timeZoneAwareAttributes`, as
  `trails build` does.
- A test drives the ts-plugin on a model with a datetime column and fails without the fix.
