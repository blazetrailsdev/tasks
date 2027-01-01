---
title: "Pin the jwt bodies against ruby-jwt v3.3.2"
status: draft
updated: 2027-01-01
rfc: "0319-jwt"
cluster: null
packages: []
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

`packages/jwt` has no `parity/body-pins.json`, so `parity:api` reports `pins: 0/259 (259 unpinned)` for it. The v3.3.1 to v3.3.2 dry run labelled that bump `empty` for this reason, although it changed seven ported methods in authentication code, in these files of `vendor/ruby-jwt/v3.3.2/lib/jwt/`: `claims/issuer.rb`, `claims/subject.rb`, `claims/audience.rb`, `claims/jwt_id.rb`, `encoded_token.rb`, `jwa/hmac.rb` and `jwa/verifier_context.rb`.

`vendor/README.md` ("Upgrading a source", step 3) asks for a pin floor before a flip. The v3.3.2 bump left it out because its diff was at the size ceiling.

## Acceptance criteria

- `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin-all --source ruby-jwt` is run with ruby-jwt at `v3.3.2`, and `packages/jwt/parity/body-pins.json` is committed.
- `pnpm parity:api --package jwt` reports no unpinned matched body, and `pnpm parity:api:pins` shows no DRIFT or STALE for jwt.
