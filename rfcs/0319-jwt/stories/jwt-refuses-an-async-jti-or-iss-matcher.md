---
title: "Refuse an async jti validator or iss matcher in JWT.decode instead of accepting every token"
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

An `async` function passed as `verifyJti` or `iss` makes `JWT.decode` accept every token. The call returns a promise, and a promise is truthy:

- `JwtId#verifyBang` (`packages/jwt/lib/claims/jwt-id.ts:30`) reads the validator's result as `verified == null || verified === false`.
- `Issuer#isExpectedIssuer` (`packages/jwt/lib/claims/issuer.ts:37`) matches with `rbEqq(issuer, iss)`, which reads a function's result with Ruby truthiness.

Checked by running it while porting ruby-jwt 3.3.2: with `{ verifyJti: async () => false }`, and with `{ verifyIss: true, iss: async () => false }`, the token decodes. A jti check is a natural place for a database or cache lookup, so an async validator is a likely mistake, and it fails open.

Ruby has no such case: `vendor/ruby-jwt/v3.3.2/lib/jwt/claims/jwt_id.rb:26` and `vendor/ruby-jwt/v3.3.2/lib/jwt/claims/issuer.rb:37` call a synchronous block. The port already refuses a promise from a key finder: `Decode#findKey` (`packages/jwt/lib/decode.ts`) and `EncodedToken#isValidSignature` (`packages/jwt/lib/encoded-token.ts`) raise an `ArgumentError`.

## Acceptance criteria

- `JWT.decode` and `EncodedToken#verifyClaimsBang` never accept a token because a jti validator or an iss matcher returned a promise. They raise, in the style the key finder uses, and leave no unhandled rejection.
- Tests in `packages/jwt/test/jwt.trails.test.ts` cover both options with a promise that resolves to `false`, one that resolves to `true`, and one that rejects, and fail on the current code.
