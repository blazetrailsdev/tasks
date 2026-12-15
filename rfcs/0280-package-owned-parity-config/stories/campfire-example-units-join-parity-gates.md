---
title: "campfire-example-units-join-parity-gates"
status: in-progress
updated: 2026-12-15
rfc: "0280-package-owned-parity-config"
cluster: null
packages:
  - "parity"
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11478
claim: "2026-12-15T16:50:12Z"
assignee: "call-args-naming-actionview-listen-enroll"
blocked-by: null
closed-reason: null
---

## Context

The three units of the Campfire example, `chat` (`examples/chat/app`), `platform-agent` (`examples/chat/packages/platform-agent/lib`) and `surfguard` (`examples/chat/packages/surfguard/lib`), are held only by `rubyCompatCalls`. Their `parity.config.ts` files exempt them from `protocolDefinition`, `protocolCall`, `namingShape` and `callArgsNaming` (RFC 0280). Measured at trails `3a5bca9e95`:

- `protocolDefinition` / `protocolCall`: `pnpm parity:api:calls` is green with all three enrolled. `chat` scores 640/669 methods with the protocol names counted; compare against an un-enrolled run to see whether any missing member is a protocol one.
- `namingShape`: the gate is differential, so joining is green. `--list chat` names two existing debts: `controllers/concerns/authentication.ts:35` `_authenticatedBy` (`ivarPublic`) and `models/message/pagination.ts:17` `[Symbol.species]` (`jsProtocol`).
- `callArgsNaming`: platform-agent 0 rows, chat 16, surfguard 9. The surfguard rows are mostly one parameter spelled differently from Ruby's `ip` in `surfguard.ts` (`resolvePublicIps`, `isResolvablePublicIp`, `enforcePublicIp`, `resolvePublicIp`, `isBlockedAddress`, `normalizeHost`, `normalizeIp`, `isDisallowedIpv4`), plus `hostOf`'s `deleteSuffix`. The chat rows include `controllers/accounts/logos-controller.ts show expires_in`, `controllers/rooms/directs-controller.ts create find_or_create_for`, `helpers/rooms-helper.ts buttonToDeleteRoom span`, `models/opengraph/metadata.ts sanitizeFields sanitize` and `models/webhook.ts post request`.

## Acceptance criteria

- None of the three `parity.config.ts` files has an `exempt` entry.
- `pnpm parity:api:calls`, `parity:api:calls:args` and `parity:api:naming-shape` are green, with the rows above converged to the vendored Ruby.
