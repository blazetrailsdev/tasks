---
title: "Create @blazetrails/vite-plugin-trails and move trailsPlugin and DevServer into it"
status: in-progress
updated: 2026-12-10
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: plugin
packages: ["trailties", "rackup", "scripts"]
deps: ["vite-ssr-runner-spike"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11337
claim: "2026-12-10T18:13:10Z"
assignee: "vite-plugin-trails-package-promotes-trails-plugin"
blocked-by: null
closed-reason: null
---

## Context

Not to be started before RFC open question 4 is ruled on. Open question 1
decides this story's scope, not whether it starts: creating the package
(the first criterion) stands under every answer, and the import graph
depends on it. Moving `trailsPlugin` and `DevServer` (the remaining
criteria) is done only once question 1 is ruled (a) or (b); while it is
unruled, or under (c), the story is the first criterion alone, about 100
lines, and those two stay in trailties.

`trailsPlugin` (`packages/trailties/lib/server/vite-plugin.ts:14`) and
`DevServer` (`packages/trailties/lib/server/dev-server.ts:19`, registered as
the Rackup handler `vite` at `:92`) are `@internal @noRailsEquivalent
PERMANENT` test infrastructure since RFC 0235
(`vite-trails-dev-server-topology`, trails#10406). The RFC promotes them.

They cannot stay in trailties: a production boot must not reach `vite`
(`packages/trailties/test/production-boot.trails.test.ts:8,14`, which names
`/server/dev-server.ts`), and
`packages/actionpack/test/published-entry-points.trails.test.ts:4` forbids
`vite` in published entry points. `@blazetrails/vite-trails` is the
`vite_rails` port and is parity-enrolled (`parity.config.ts`), so a plugin
there is extra surface on a ported gem.

Rails has no counterpart: `Rails::Server#start` is `super()`
(`vendor/rails/v8.0.5.2/railties/lib/rails/commands/server/server_command.rb:32-41`).

## Acceptance criteria

- [ ] `packages/vite-plugin-trails` exists, with the registrations a new
      package with tests needs (ci.yml, the guard fixture, vitest project),
      and is not enrolled in any parity gate.
- [ ] `trailsPlugin` and `DevServer` live there, exported, without
      `@internal`. `Handler.register("vite", …)` runs when the package is
      imported, and `Handler.get("vite")` finds it from an app that depends on
      the package.
- [ ] trailties no longer contains `server/vite-plugin.ts` or
      `server/dev-server.ts`, and `production-boot.trails.test.ts` still
      passes with its `dev-server` pattern pointed at the new package.
- [ ] The ESLint boundary in `eslint.config.mjs:1436-1461` is redrawn: no
      framework package imports `@blazetrails/vite-plugin-trails`; it may
      import `vite-assets` and `vite-trails`.
- [ ] `packages/trailties/test/server/dev-server-config-x.trails.test.ts` and
      `test/commands/server.test.ts`' `DevServer` cases move with the code and
      pass.
- [ ] actionpack's system-testing server
      (`packages/actionpack/lib/action-dispatch/system-testing/server.ts`) is
      unchanged.

## Definition of done

Behaviour is unchanged: the plugin still takes a built `app`. Loading through
the runner is `plugin-loads-app-code-through-the-module-runner`, which is
also where the handler moves to being built after the runner import
(RFC § "Phase 0 findings", point 1).

## Notes

If RFC open question 1 is ruled no, this story is narrowed to its first
criterion, creating the package, at about 100 lines: `trailsPlugin` and
`DevServer` stay in trailties as test infrastructure, and the package holds
the import-graph plugin only (RFC § "What each ruling changes").
