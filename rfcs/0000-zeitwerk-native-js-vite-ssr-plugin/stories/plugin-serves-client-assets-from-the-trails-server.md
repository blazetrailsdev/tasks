---
title: "Client assets and their tags come from the trails server's own Vite; the proxy path stays selectable"
status: draft
updated: 2026-12-08
rfc: "0000-zeitwerk-native-js-vite-ssr-plugin"
cluster: plugin
packages: ["vite-trails", "vite-assets"]
deps:
  [
    "plugin-loads-app-code-through-the-module-runner",
    "dev-server-embedded-vite-is-taken-over-by-vite-plugin-ruby",
  ]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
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
and the tags must point at the same origin. RFC 0142 story
`dev-server-embedded-vite-is-taken-over-by-vite-plugin-ruby` covers the port
and base conflict and is a dependency; this story is what remains after it.

## Acceptance criteria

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
