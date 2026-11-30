---
title: "jwt: port JWT.encode for ES256"
status: in-progress
updated: 2026-11-30
rfc: "0262-campfire-port"
cluster: campfire-deps
packages: [jwt]
deps: [ruby-compat-openssl-pkey-ec]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#10929
claim: "2026-11-28T23:55:07Z"
assignee: "campfire-port-mega"
blocked-by: null
---

## Context

RFC § Design. web-push's `Request#build_vapid_header` calls
`JWT.encode(payload, key, "ES256", header)`. jwt 3.3.1 is 2,925 lines; only
the encode path and the ECDSA algorithm are reached.

## Acceptance criteria

- [ ] jwt 3.3.1 vendored, `packages/jwt` with `JWT.encode`, `Encode`, `JWA::Ecdsa` signing, `Base64.url_encode`
- [ ] the gem's encode specs for ES256 ported and passing
- [ ] decode and other algorithms not ported
- [ ] the new package registered as a new package needs (`ci.yml` lanes, the workspace guard fixture, `vendor/sources.ts`)
