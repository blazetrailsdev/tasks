---
title: "campfire: move useragent, surfguard and platform-agent into the app's lib"
status: done
updated: 2026-12-09
rfc: "0262-campfire-port"
cluster: campfire-deps
packages: ["useragent", "surfguard", "platform-agent"]
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: trails#10888
claim: "2026-12-09T13:03:44Z"
assignee: "action-text-content-load-hook-fires-before-to-prepare"
blocked-by: null
closed-reason: null
---

## Context

trails#10888 ports three gems Campfire depends on as workspace packages: `packages/useragent` (~5,300 lines, useragent 0.16.11), `packages/surfguard` (~1,700) and `packages/platform-agent` (~300), each registered in `vendor/sources.ts` (`portedBy`) and depended on from `examples/campfire/package.json:48,59,62`. The operator does not want these as shared trails packages: they are app dependencies, not framework. autolink and lexxy stay packages (`autolink-extract-to-own-pr`, `lexxy-extract-to-own-pr`).

## Acceptance criteria

- The three ports live under `examples/campfire/lib/` (each keeping its gem's file layout, e.g. `lib/user_agent/…` → `lib/user-agent/…`), with their tests under `examples/campfire/test/lib/`, and `packages/{useragent,surfguard,platform-agent}` are gone.
- Their `vendor/sources.ts` entries either point parity at the Campfire paths or are removed, whichever the parity tooling supports for an example app; no package-only registrations (ci.yml, tsconfig references, website aliases) remain.
- Campfire's typecheck and tests stay green.
