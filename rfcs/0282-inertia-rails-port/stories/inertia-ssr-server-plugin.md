---
title: "Port the Puma inertia_ssr plugin onto a trails server lifecycle hook"
status: in-progress
updated: 2026-12-26
rfc: "0282-inertia-rails-port"
cluster: in-features
packages: ["inertia", "trailties"]
deps: ["inertia-ssr"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11896
claim: "2026-12-26T18:40:19Z"
assignee: "inertia-controller"
blocked-by: null
closed-reason: null
---

## Context

RFC Design §3 and Open question 2. `vendor/inertia_rails/v3.24.0/lib/puma/plugin/inertia_ssr.rb` spawns and supervises the SSR process. Add the `trails server` lifecycle hook (booted, stopped, restart) in `packages/trailties/lib/commands/server.ts` and port the plugin onto it. Owns `puma_plugin_spec.rb` (6). **Blocked on Open question 2.**

## Acceptance criteria

- `trails server` with SSR enabled starts, restarts and stops the SSR process.
- `puma_plugin_spec.rb` passes against the hook.
