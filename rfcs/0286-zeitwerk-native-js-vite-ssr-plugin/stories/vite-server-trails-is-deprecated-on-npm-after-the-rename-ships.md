---
title: "Publish @blazetrails/vite-plugin-trails, then deprecate @blazetrails/vite-server-trails on npm"
status: blocked
updated: 2026-12-13
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: null
claim: "2026-12-13T03:02:39Z"
assignee: "trails-esbuild-preset-is-deleted-for-the-vite-targets"
blocked-by: "Waiting on the operator: pnpm release:bootstrap, then a release that publishes @blazetrails/vite-plugin-trails, then npm deprecate. The new name is 404 on npm on 2026-12-12"
closed-reason: null
---

## Context

trails#11384 renamed `@blazetrails/vite-server-trails` to `@blazetrails/vite-plugin-trails` (`packages/vite-plugin-trails/package.json`). On 2026-12-12 the new name answers 404 on npm, and the old name is published up to `0.1.0-alpha0.12` with no deprecation notice.

`@blazetrails/trailties` and `@blazetrails/zeitwerk` at `0.1.0-alpha0.12` look for the old name, and the plugin and `packages/zeitwerk/lib/core-ext/kernel.ts` share the renamed `Symbol.for("@blazetrails/vite-plugin-trails:autoload-root")`. So the order matters: deprecating the old name before a release carries the new one would send users to a combination that does not work. The README's rename note (`packages/vite-plugin-trails/README.md`, "Renamed from") gives users the same rule.

The npm steps need the operator's npm login. `docs/releasing.md` describes `pnpm release:bootstrap`.

## Acceptance criteria

- The operator runs `pnpm release:bootstrap`, which creates `@blazetrails/vite-plugin-trails` on npm and adds its Trusted Publisher. This happens before the next release tag is pushed.
- The next release publishes `@blazetrails/vite-plugin-trails`, `@blazetrails/trailties` and `@blazetrails/zeitwerk` at one version.
- Only after that, the operator runs `npm deprecate @blazetrails/vite-server-trails "Renamed to @blazetrails/vite-plugin-trails. Upgrade all @blazetrails/* packages together when you switch."`
- `npm view @blazetrails/vite-server-trails deprecated` prints that message.
