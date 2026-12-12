---
title: "Client assets and their tags come from the trails server's own Vite; the proxy path stays selectable"
status: in-progress
updated: 2026-12-12
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: plugin
packages: ["vite-trails", "vite-assets"]
deps: ["plugin-loads-app-code-through-the-module-runner"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11374
claim: "2026-12-12T02:56:00Z"
assignee: "plugin-serves-client-assets-from-the-trails-server"
blocked-by: null
closed-reason: null
---

## Context

`vite_rails.proxy` inserts `ViteRuby::DevServerProxy` at middleware position 0
when `ViteRuby.run_proxy?`
(`vendor/vite_ruby/v3.11.1/vite_rails/lib/vite_rails/engine.rb:6-8`), ported in
`packages/vite-trails/lib/engine.ts`; `isRunProxy` is `isDevMode`
(`packages/vite-assets/lib/vite-assets.ts:299`). `ViteTrails::TagHelpers`
builds dev-server URLs from `config/vite.json`.

With Vite inside `trails server`, a proxy from the server to itself is wrong,
and the tags must point at the same origin.

RFC 0142 story `dev-server-embedded-vite-is-taken-over-by-vite-plugin-ruby`
describes the conflict this meets: `vite-plugin-ruby`'s `config()` hook sets
`server.port` (3036) and `base` (`/vite-dev/`), so an embedded server binds
there and not on `-p`, and application routes answer "did you mean
/vite-dev/…". That story accepts either of two shapes, a separate Vite
process behind `DevServerProxy` or stripped server settings, and its
criterion reads "HMR through the proxy". Server mode needs the second shape
and has no proxy, so that story is not a dependency: this one does the work
for server mode, and the 0142 story is reported to the operator to be
narrowed to the two-process mode or closed as superseded.

This story also chooses the HTTP embedding: Vite owning the server, as
`DevServer` does now, or Vite in middleware mode behind rackup's Node handler,
which the spike used for Rack requests only (RFC § "Phase 0 findings", point
7).

## Acceptance criteria

- [ ] With server mode on and `vite-plugin-ruby` in `vite.config.ts`, the
      server binds on `-p` and `-b`, application routes answer, and assets
      are served under the configured `base`. The plugin overrides the
      `server` settings `vite-plugin-ruby` sets; it does not ask the
      application to apply that plugin to builds only.
- [ ] The story records which HTTP embedding it chose and why, with the
      client HMR socket working under it.
- [ ] With the plugin's server mode on, a page rendered in development loads
      its entrypoint, stylesheet and the Vite client from the `trails server`
      origin, and browser HMR for a stylesheet works.
- [ ] `DevServerProxy` is not in the middleware stack in that mode. The arm
      that leaves it out lives in the plugin package or in the configuration
      it sets, not in an edit to `vite_trails.proxy`'s ported body.
- [ ] With server mode off and `bin/vite dev` running, the vite_rails path
      works as today: `DevServerProxy` at position 0, and the existing
      two-process integration test from `vite-trails-dev-server-topology`
      (trails#10406) passes unedited.
- [ ] `pnpm parity:api` and `pnpm parity:test` deltas for `vite-assets` and
      `vite-trails` are zero.

## HTTP embedding chosen (trails#11374)

Vite runs in middleware mode on an HTTP server `DevServer` owns, with the
client HMR socket on that same server. A server Vite owns binds where
`vite-plugin-ruby` says and answers every path outside `base` with "did you
mean /vite-dev/…"; middleware mode does neither, so `-p` and `-b` hold and
server blocks settle before the bind. The rules are in trails'
`packages/trailties/CLAUDE.md`, "The development host may be Vite's module
runner".

For the operator: RFC 0142's
`dev-server-embedded-vite-is-taken-over-by-vite-plugin-ruby` is covered for
server mode and is to be narrowed to the two-process mode or closed as
superseded.
