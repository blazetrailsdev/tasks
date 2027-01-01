---
title: "Bump ruby-jwt to v3.3.2: refuse public keys as HMAC secrets, and reject a missing iss or sub"
status: in-progress
updated: 2027-01-01
rfc: "0319-jwt"
cluster: null
packages: ["jwt"]
deps: []
deps-rfc: []
est-loc: 700
priority: null
pr: trails#12146
claim: "2027-01-01T01:25:01Z"
assignee: "ruby-jwt-bump-to-v3-3-2"
blocked-by: null
closed-reason: null
---

## Context

`vendor/sources.ts:1668` pins ruby-jwt at `v3.3.1`. `v3.3.2` (SHA `593a41b78aff38a6fd8b36113b9fce485163a768`, 2026-11-28) tightens claim and key checks, and `packages/jwt` still has the 3.3.1 behavior. It is a row of the "Upstream drift" report, trails#11774. omniauth-openid-connect, omniauth-google-oauth2, omniauth-auth0, omniauth-entra-id, oauth2 and web-push all depend on `@blazetrails/jwt`.

The 3.3.2 changelog lists:

- **A public key or certificate is refused as an HMAC secret** (`lib/jwt/jwa/hmac.rb`, `public_key_material?`). In trails, `validateKeyBang` in `packages/jwt/lib/jwa/hmac.ts` checks only the type, that the key is not empty, and its length.
- **A missing `iss` or `sub` is rejected** (`lib/jwt/claims/issuer.rb`, `lib/jwt/claims/subject.rb`). In trails, `Issuer#verifyBang` (`packages/jwt/lib/claims/issuer.ts`) matches a missing `iss` against the expected issuers, and `Subject#verifyBang` (`packages/jwt/lib/claims/subject.ts`) compares a missing `sub` as `""`.
- **The `iss` and `jti` checks raise claim errors instead of crashing** (`issuer.rb`, `lib/jwt/claims/jwt_id.rb`).
- **A payload that is not a JSON object raises `JWT::ClaimValidationError`.**
- **Reading an unencoded payload no longer marks the claims as verified** (`lib/jwt/encoded_token.rb`).
- **The remaining keys are tried** when one is of the wrong type or on another EC curve (`lib/jwt/jwa/verifier_context.rb`).

The dry run of 2026-12-28 (Actions run 52316950747) labels this bump `empty`: no seed row and no red gate. That label is wrong. The same report has 8 lib files changed (+58, -20), `unpinnedChanged: 7`, 3 new methods and 75 new tests. `packages/jwt` has no `parity/body-pins.json`, so no gate will report the changed bodies.

Story `jwt-full-port` ported 3.3.1.

## Acceptance criteria

- ruby-jwt is pinned at `v3.3.2` by the runbook in `vendor/README.md` ("Upgrading a source"), with the lockfile, mirrors, `packages/jwt/parity.config.ts` version and citations moved.
- Every method body in the `v3.3.1...v3.3.2` diff of `lib/` is re-read and converged, found from the diff and not from the gates.
- The new and changed upstream specs are ported, and `parity:api` and `parity:test` for `jwt` do not drop.
- `JWT.decode` with an HMAC algorithm and a PEM or OpenSSH public key as the secret raises, as in 3.3.2.
- The tests of the dependent packages listed above pass.
- If the ported specs exceed the PR ceiling, the PR carries the lib changes with their specs, and the remaining specs are filed as a story.
