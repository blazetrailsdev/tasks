---
title: "warden-strategy-run-awaits-async-authenticate"
status: in-progress
updated: 2026-12-05
rfc: "0220-warden-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11173
claim: "2026-12-05T22:26:24Z"
assignee: "warden-strategy-run-awaits-async-authenticate"
blocked-by: null
closed-reason: null
---

## Context

Found by trails#11161's review. `Warden::Proxy#_run_strategies_for` (`vendor/warden/v1.2.9/lib/warden/proxy.rb:358-380`) calls `strategy._run!` (`lib/warden/strategies/base.rb`, `_run!` → `authenticate!`) and then reads `halted?` / `successful?`. In trails, `Base#_runBang` (`packages/warden/lib/strategies/base.ts:35-39`) calls `authenticateBang()` without awaiting it, and `Proxy#_runStrategiesFor` (`packages/warden/lib/proxy.ts:~314`) calls `_runBang()` without awaiting it. So any async `authenticate!`, including every AR-backed user lookup (the Devise case), runs `success!` after `_performAuthentication` has already read `winningStrategy.isSuccessful()`. The result is dropped and the promise floats.

## Acceptance criteria

- `Base#_runBang` awaits `authenticateBang`. `Proxy#_runStrategiesFor` is async and awaits `_runBang` in Rails' loop order, and `_performAuthentication` awaits `_runStrategiesFor` (CLAUDE.md § "Every promise has an owner").
- `packages/warden/test/strategies/base.test.ts` awaits `_runBang`.
- A test where a strategy's `authenticateBang` awaits before `successBang` authenticates through `Proxy#authenticate`. The worked example (`packages/trailties/test/boot-app-warden-worked-example.trails.test.ts`) switches to an async user lookup.
