---
title: "dalli: Integer() conversions use kernelInteger; ttl ||= default"
status: done
updated: 2026-12-14
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: 70
pr: trails#11417
claim: "2026-12-13T23:26:08Z"
assignee: "activesupport-time-to-datetime-start-and-to-time"
blocked-by: null
closed-reason: null
---

## Context

`Integer(value, 10)` / `Integer(...)` is hand-rolled in the dalli port: `packages/dalli/lib/client.ts` `validateUint64` and `ttlToI` (regex; rejects `" 300\n"`, which `dalli/client.rb:1048,1159` accept), `packages/dalli/lib/protocol/ttl-sanitizer.ts` `integer10` (`ttl_sanitizer.rb:27`), and `Math.trunc(Number(...))` in `value-marshaller.ts` / `string-marshaller.ts` (`value_marshaller.rb:50`, `string_marshaller.rb:24`; `"abc"` must raise Integer's ArgumentError, not the "must be positive" one).
Also `ttlOrDefault` uses `??=` where `client.rb:1124` has `||=`: `set(k, v, false)` must take the default TTL.

## Acceptance criteria

- Every site calls ruby-compat `kernelInteger(value, 10)` (`{ exception: false }` for uint64); the `integer10` copy is deleted.
- `ttlOrDefault` treats `false` like `nil`.
- trails tests cover `" 300\n"`, `"abc"`, and `set(k, v, false)`.
