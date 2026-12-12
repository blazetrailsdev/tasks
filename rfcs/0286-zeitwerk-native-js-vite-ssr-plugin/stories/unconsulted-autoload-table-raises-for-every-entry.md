---
title: "An unconsulted autoload table raises for every boot entry, not only config/environment"
status: in-progress
updated: 2026-12-12
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11376
claim: "2026-12-12T11:14:37Z"
assignee: "unconsulted-autoload-table-raises-for-every-entry"
blocked-by: null
closed-reason: null
---

## Context

trails#11350 shipped `autoload-table-fallback-logs-and-unconsulted-table-raises` with a narrowed
raise. `_tableFallback` (`packages/zeitwerk/lib/core-ext/kernel.ts`) raises "no
virtual:trails/autoload table" only for a file under the marked app root whose root holds
`config/environment.{ts,js}`. The marker is `TRAILS_AUTOLOAD_TABLE` (vitest `test.env`) or the
`Symbol.for("@blazetrails/vite-server-trails:autoload-root")` seat (`configResolved`) in
`packages/vite-server-trails/lib/autoload.ts`. The narrowing exists because the trailties
vitest project (`vitest.config.ts`, `autoloadPlugin()`) boots fixture apps from
`config/application.ts` (`packages/trailties/test/boot-app-*.trails.test.ts`,
`packages/vite-server-trails/test/dev-server-config-x.trails.test.ts`), never consulting a table,
and its root is the repo root. Two gaps remain:

- the plugin's `transform` only injects `virtual:trails/autoload` into `config/environment`, so a
  boot from `config/application` never consults the table and is silently allowed;
- a plain-node child process spawned from a vitest worker inherits `TRAILS_AUTOLOAD_TABLE` and
  would raise for an app root with `config/environment` and no table.

## Acceptance criteria

- [ ] A boot that loads the app through the plugin consults the table whether it enters at
      `config/environment` or `config/application`, and the boot-app tests register one.
- [ ] With the plugin active, boot raises whenever no table was consulted, with no
      `config/environment` existence check.
- [ ] A child process not running under Vite does not see the marker (or the marker names the
      process that set it).
