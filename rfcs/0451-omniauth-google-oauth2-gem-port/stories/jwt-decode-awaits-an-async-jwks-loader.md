---
title: "JWT.decode accepts a jwks loader that returns a promise"
status: in-progress
updated: 2026-12-27
rfc: "0451-omniauth-google-oauth2-gem-port"
cluster: google-groundwork
packages: ["jwt"]
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11925
claim: "2026-12-27T04:34:09Z"
assignee: "jwt-decode-awaits-an-async-jwks-loader"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 5, and its open question 1, which must be settled first. This story is
written for option (a).

`omniauth-google-oauth2` calls `JWT.decode` with
`jwks: ->(opts) { google_jwks(force: opts[:invalidate]) }`
(`lib/omniauth/strategies/google_oauth2.rb:274-281` at `v1.2.3`), and the lambda fetches
Google's keys. ruby-jwt calls the loader once, and a second time with
`invalidate: true` when no key matches
(`vendor/ruby-jwt/v3.3.1/lib/jwt/jwk/key_finder.rb:58-70`).

In trails, `KeyFinder#resolveKey` hands the loader's result to `new Set(...)`
(`packages/jwt/lib/jwk/key-finder.ts:68-75`), and a promise raises `ArgumentError` at
`packages/jwt/lib/jwk/set.ts:36`. `Decode#setKey` (`packages/jwt/lib/decode.ts:84-102`)
and `decodeSegments` (`:51`) are the callers. `Decode#findKey` refuses a promise from
a key finder block (`:130-141`).

## Acceptance criteria

- [ ] With a loader that returns a promise, `JWT.decode` returns a promise of
      `[payload, header]`. With any other `jwks`, or none, it is synchronous and its type
      is unchanged.
- [ ] An unknown `kid` calls the async loader again with `invalidate` and `kidNotFound`,
      and a key found by that second call is used.
- [ ] The promise rejects, with the class and message the synchronous path raises, for a
      bad signature, an unknown `kid` after both calls, an empty key set, and
      a failed `iss`, `aud`, `exp`, `nbf` or required claim.
- [ ] A disallowed `alg`, a malformed token or a token with no `kid` raises before the
      loader is called, so synchronously: `Decode` checks these first, as ruby-jwt does
      (`verify_algo` before `set_key` in `vendor/ruby-jwt/v3.3.1/lib/jwt/decode.rb`), and
      only a call tells whether a loader is async.
- [ ] A rejected loader rejects the decode with the loader's own error.
- [ ] No path returns or resolves with claims before the signature and claims are
      checked.
- [ ] Every synchronous `JWT.decode` test passes unchanged.
