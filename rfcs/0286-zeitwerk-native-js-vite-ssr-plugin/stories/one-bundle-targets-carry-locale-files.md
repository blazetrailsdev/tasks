---
title: "one-bundle-targets-carry-locale-files"
status: done
updated: 2026-12-14
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11421
claim: "2026-12-14T03:26:13Z"
assignee: "mini-magick-fails-to-load-in-workerd"
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#11388. `Engine`'s `add_locales` initializer pushes `paths["config/locales"]` (`packages/trailties/lib/engine.ts:517`; `vendor/rails/v8.1.4.1/railties/lib/rails/engine/configuration.rb:97-98`), which answers only existing files. In a one-bundle target (`trailsPlugin({ target: "cloudflare-worker" | "serverless-lambda" })`) an installed engine's `config/locales` is not mounted (`ENGINE_PATHS`, `packages/vite-plugin-trails/lib/plugin.ts`), so its translations are skipped silently.

Mounting is not enough. `buildAutoload`'s `BOOT_PATHS` (`packages/trails-tsc`) has no `config/locales`, so no table holds a locale module, the application's own included, and a `.json` or `.yml` locale is read from a file system the bundle does not have.

## Acceptance criteria

- The application's and each installed engine's `config/locales` files, `.ts`, `.js` and `.json`, are in both one-bundle targets, and a translation from each resolves with no file system.
- `packages/vite-plugin-trails/test/build.trails.test.ts` covers one application locale and one engine locale.
