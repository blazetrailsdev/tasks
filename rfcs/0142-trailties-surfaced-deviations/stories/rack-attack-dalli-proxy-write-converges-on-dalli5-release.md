---
title: "rack-attack-dalli-proxy-write-converges-on-dalli5-release"
status: draft
updated: 2026-12-10
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: ["rack-attack"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/rack-attack/lib/attack/store-proxy/dalli-proxy.ts` `write` sends `String(value)` where the vendored rack-attack `lib/rack/attack/store_proxy/dalli_proxy.rb#write` passes `value` with `raw: true`. Dalli 5 (`vendor/dalli/v5.5.0/lib/dalli/protocol/string_marshaller.rb:28-29`) raises `MarshalError` for a non-String in raw mode, so fail2ban's Integer counters broke once `@blazetrails/dalli` replaced memjs (trails#11329). rack-attack upstream main converts the value before the write; the vendored tag predates that.

## Acceptance criteria

- Bump the rack-attack vendor source to a release whose `DalliProxy#write` handles Dalli 5's raw-mode String requirement, re-pin the body, and port its `write` line for line.
- Remove the `@inventedArm String` receipt from `DalliProxy#write`.
- rack-attack's fail2ban / allow2ban tests pass against `@blazetrails/dalli`.
