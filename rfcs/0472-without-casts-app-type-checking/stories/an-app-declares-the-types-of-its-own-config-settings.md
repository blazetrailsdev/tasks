---
title: "an-app-declares-the-types-of-its-own-config-settings"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12155
claim: "2027-01-01T03:21:55Z"
assignee: "an-app-declares-the-types-of-its-own-config-settings"
blocked-by: null
closed-reason: null
---

## Context

An app cannot give its own settings a type, so it casts `config` each time it reads or writes one. Measured on trails `4d5051343c`: 15 casts of this kind under `examples/`, for example:

- `examples/chat/config/initializers/version.ts:4` and `examples/chat/app/helpers/version-helper.ts:7` (`config.appVersion`)
- `examples/chat/config/initializers/vapid.ts:4` and `web-push.ts:8`, `examples/chat/lib/web-push/notification.ts:63`, `examples/chat/app/models/room/message-pusher.ts:125` (`config.x`)
- `examples/chat/app/views/layouts/application.html.tse:17` (`config.x.vapid`)
- `examples/electron-writebook/config/initializers/version.ts:3`, `app/helpers/version-helper.ts:7`, `app/controllers/concerns/version-headers.ts:14`

Two places hold such settings, and both use `method_missing` in Rails:

- **`config.x`** is `Custom` (`packages/trailties/lib/application/configuration.ts:797`), typed `[configuration: string]: any`. Code compiles without a cast, but nothing is checked.
- **`config` itself** is `Configuration` (`packages/trailties/lib/trailtie/configuration.ts:123`, `methodMissing`). It has no declaration for a name it does not know, so a cast is the only way in.

Neither class is exported from `packages/trailties/lib/index.ts` under a name an app can augment. That was read, not compiled: check first whether an app can already merge into either class through a published entry point.

## Converged shape

The package exports an interface for each of the two places. An app adds its settings by module augmentation, and every read through `Trails.application.config`, `Trails.configuration` and their `.x` sees them, in `.ts` files and in `.tse` views. Types only: no method is added and nothing changes at run time. An undeclared `config.x` name still compiles, because Rails accepts any.

## Acceptance criteria

- A type test in `packages/trailties/dx-tests`, reading the built declarations, declares one setting on `config` and one on `config.x`. Both read back with the declared type, and assigning a value of the wrong type is an error (`// @ts-expect-error`).
- `examples/chat` and `examples/electron-writebook` declare their settings once each, and no cast of `config`, `configuration` or `.x` to reach an app's own setting remains in either app, tests and views included.
- `pnpm examples:typecheck` passes.
- The website's configuration guide, or the trailties README if the guide does not cover `config.x`, shows how an app declares a setting.
