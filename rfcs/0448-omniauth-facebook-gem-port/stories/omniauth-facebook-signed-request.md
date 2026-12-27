---
title: "Create @blazetrails/omniauth-facebook and port SignedRequest"
status: in-progress
updated: 2026-12-27
rfc: "0448-omniauth-facebook-gem-port"
cluster: facebook-strategy
packages: ["omniauth-facebook"]
deps:
  - omniauth-provider-shared-setup
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11911
claim: "2026-12-26T23:44:55Z"
assignee: "omniauth-facebook-port-8538b5"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2 and 3. `lib/omniauth/facebook/signed_request.rb` (52 lines at `v11.0.0`),
`lib/omniauth/facebook/version.rb`, `test/signed_request_test.rb`, and the fixtures
`payload.json` and `signed_request.txt`.

`parse_signed_request` (`:26-40`) decodes the payload, refuses any `algorithm` but
`HMAC-SHA256`, and returns `nil` when the signature does not match.
`UnknownSignatureAlgorithmError` extends `NotImplementedError` (`:6`), which is a
`ScriptError` in Ruby and not a `StandardError`, so it has to be rescued by name.
`OpenSSL.HMAC.digest` and `Base64` are in ruby-compat.

## Acceptance criteria

- [ ] `packages/omniauth-facebook` exists, is registered everywhere `omniauth-oauth2` is,
      is enrolled in the parity gates, and has a README. Its `vendor/sources.ts`
      exclusions are gone.
- [ ] **Signature.** A payload changed after signing, or signed with another secret, gives
      `null`.
- [ ] **Algorithm.** Any `algorithm` but `HMAC-SHA256`, or none, raises
      `UnknownSignatureAlgorithmError` with the gem's message.
- [ ] An empty value gives `null`.
- [ ] `signed_request_test.rb` passes with the gem's fixtures, unchanged.
- [ ] The strategy is recorded against `omniauth-facebook-strategy`.
