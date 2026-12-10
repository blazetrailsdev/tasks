---
title: "Spike: a trails app loaded through Vite's module runner, go or no-go"
status: in-progress
updated: 2026-12-10
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: plugin
packages: ["trailties", "zeitwerk"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11319
claim: "2026-12-10T01:12:32Z"
assignee: "generated-app-sees-a-live-constant-table"
blocked-by: null
closed-reason: null
---

## Context

The RFC rests on Vite's Environment API doing five things it has not been
shown to do for a trails app. Vite 7.3.1 is installed and exports
`createRunnableDevEnvironment`, `createServerModuleRunner` and the `hotUpdate`
plugin hook (`node_modules/vite/dist/node/index.d.ts`), and `ModuleRunner`
(`dist/node/module-runner.d.ts`). Nothing in trails uses them:
`packages/trailties/lib/server/vite-plugin.ts:14-47` mounts a Rack app that
Node already loaded, and `server/dev-server.ts:59-69` calls `createServer` with
that one plugin.

RFC 0213's reload design was settled the same way, by
`zeitwerk-reload-generation-spike`, before any reload code was written.

## Acceptance criteria

A test under `packages/trailties/test/server/`, named `*.trails.test.ts`, runs
against a fixture app and answers each point. The findings are written into
the RFC README, and a no on any of the first four is reported to the operator
before another story starts.

- [ ] `config/environment.ts`, loaded with the server environment's
      `runner.import`, boots the application, and a request through rackup's
      Node handler mounted on the Vite server's middleware stack, the
      `handler.service(req, res)` middleware `trailsPlugin` mounts, answers 200. `trailsPlugin` itself takes an application that has already
      booted, so the spike cannot go through it; changing that is
      `plugin-loads-app-code-through-the-module-runner`.
- [ ] Identity: `Trails`, `TopLevel` and `Registry` seen from inside the
      runner are the objects the test process holds, for the workspace-linked
      packages and for one installed dependency. Record the `external`
      setting that achieves it. An installed `@blazetrails/*` package needs
      the registry, so that run is by hand and its result is recorded in the
      RFC README, not asserted by the test.
- [ ] A changed file under `app/models` does not make Vite re-run the entry.
      Record whether that takes a `hotUpdate` hook returning an empty list, a
      runner created with `hmr: false`, or something else.
- [ ] After the modules under a root are invalidated, importing one evaluates
      it again, a static importer of it binds the new module, and the old
      module object is collectable. No `?zeitwerk=` appears in a module id.
- [ ] `rbFLoad`'s fresh-URL load (`packages/ruby-compat/lib/load.ts:207-209`,
      `path.search = ?N`) evaluates a file again through the runner, or the
      spike names what replaces it.
- [ ] The same plugin, in a vitest config, makes a virtual module available to
      a test file.
- [ ] Reported, not gated: cold boot time through the runner against plain
      Node for `examples/twitter-clone`, and which HTTP embedding the spike
      used. The choice between Vite owning the server and middleware mode
      behind rackup's Node handler needs the client HMR socket, and is made
      in `plugin-serves-client-assets-from-the-trails-server`.

## Definition of done

Spike code that proves a point stays as a test. No production code path
changes in this story.

## Notes

Run on 2026-12-08, ahead of promotion, at the operator's request. The findings
are in the RFC README § "Phase 0 findings". No gating point failed. The test
and its fixtures are written and unmerged; this story's status is set by the
trails PR that lands them.
