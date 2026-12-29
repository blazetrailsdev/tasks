---
title: "net-http-connect-reset-ends-the-ssr-restart-loop"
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

A connection reset during connect ends the Inertia SSR plugin's restart loop in trails, where the gem keeps restarting. Found in review of trails#11970, which fixed the same reset in the plugin's test only.

If the SSR process dies between the kernel completing a health probe's handshake and Node reading the socket error, Node reports `connect ECONNRESET`:

- `packages/inertia/lib/puma/plugin/inertia-ssr.ts` `waitForBoot` rescues `ECONNREFUSED`, `EADDRNOTAVAIL`, `OpenTimeout` and `ReadTimeout`, the same four as `vendor/inertia_rails/v3.24.0/lib/puma/plugin/inertia_ssr.rb:113-120`. The reset is raised through it and out of `runSsrLoop`.
- `packages/ruby-compat/lib/net/http.ts` `connect` raises before `transportRequest`'s idempotent retry (which does rescue `ECONNRESET`) is entered.
- `packages/ruby-compat/lib/socket.ts:672-682` `_rsockSysFail` returns the host's error unchanged.

In Ruby, `connect(2)` has already succeeded. The reset reaches the GET, `Net::HTTP` retries it, and the reconnect raises `ECONNREFUSED`, which `wait_for_boot` rescues.

Reproduced 3 of 3 times on each side: start a listener that never accepts, call `HTTP.start(host, port, …, (http) => http.get("/health"))`, and kill the listener right after the connect is issued, before the event loop turns. trails raises `Failed to open TCP connection to 127.0.0.1:<port> (connect ECONNRESET …)`; Ruby 3.3 raises `Errno::ECONNREFUSED`. The effect on the restart loop is from reading the code.

The rescue list in `waitForBoot` already matches the gem, so the divergence is in ruby-compat's connect, not in the plugin.

## Acceptance criteria

- With the ordering above, an idempotent `HTTP.start` request ends in `Errno::ECONNREFUSED`, as in Ruby, and `waitForBoot` keeps its gem rescue list.
- A regression test covers the ordering deterministically and fails before the fix.
- If ruby-compat now handles the reset for `TCPSocket.open` too, the `ECONNRESET` arm in `isPortOpen` (`packages/inertia/test/inertia/puma-plugin.test.ts`) is removed, matching `spec/inertia/puma_plugin_spec.rb:101-106`.
- `waitForPumaLog` and its two calls in the same file are removed. The restart tests wait there for `Inertia SSR: server ready` so that `/shutdown` cannot reset a plugin probe; the spec has no such wait (`spec/inertia/puma_plugin_spec.rb:188-191`, `:206-208`).
