---
title: "inertia-generated-app-passes-its-check-script"
status: in-progress
updated: 2026-12-29
rfc: "0282-inertia-rails-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12002
claim: "2026-12-29T00:45:44Z"
assignee: "inertia-generated-app-passes-its-check-script"
blocked-by: null
closed-reason: null
---

## Context

`pnpm check` fails in an app after `inertia:install --typescript`, for Vue and Svelte (seen while doing trails story `inertia-generated-vue-and-svelte-apps-boot-in-ci`):

```text
vite.config.ts(20,3): error TS2769: No overload matches this call.
  Object literal may only specify known properties, and 'test' does not exist in type 'UserConfigExport'.
```

`packages/trailties/lib/generators/trails/app/templates/vite.config.ts.tt:1` types the `test` key with `/// <reference types="vitest/config" />`. TypeScript reads that directive only at the top of a file. `installInertia` and `installTailwind` in `packages/inertia/lib/generators/inertia/install/install-generator.ts` call `prependFile` on `vite.config.ts`, as the gem does (`vendor/inertia_rails/v3.24.0/lib/generators/inertia/install/install_generator.rb`), so their imports land above it. The generated `check` script then runs `tsc -p tsconfig.node.json`, which includes `vite.config.ts`. React has the same config and the same `tsc` step, but was not run.

Tried by hand in both apps: dropping the directive and importing `defineConfig` from `"vitest/config"` instead of `"vite"` makes `pnpm check` pass.

## Acceptance criteria

- The app template's `vite.config.ts.tt` types `test` in a way that survives a prepended import.
- `pnpm check` passes in the React, Vue and Svelte apps that `scripts/generated-app-smoke.sh` makes, and the script runs it.
