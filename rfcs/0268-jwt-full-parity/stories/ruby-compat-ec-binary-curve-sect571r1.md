---
title: "ruby-compat-ec-binary-curve-sect571r1"
status: in-progress
updated: 2026-12-08
rfc: "0268-jwt-full-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11249
claim: "2026-12-08T00:57:54Z"
assignee: "jwt-jwk-set-operator-aliases"
blocked-by: null
closed-reason: null
---

## Context

`spec/jwt/jwa/ecdsa_spec.rb:101-108` ("when the signing key uses an unsupported curve")
calls `OpenSSL::PKey::EC.generate('sect571r1')`. ruby-compat's EC
(`packages/ruby-compat/lib/openssl-pkey-ec.ts`, `CURVES` / `_curveFor`) only knows
prime curves and raises `ECError "unknown curve name (sect571r1)"`, so the
jwt port's example is `it.skip` in `packages/jwt/test/jwa/ecdsa-spec.test.ts`.
MRI resolves any curve OpenSSL builds in (`vendor/ruby/v3.3.11/ext/openssl/ossl_pkey_ec.c`,
`ec_key_new_from_group` / `EC_GROUP_new_by_curve_name`).

## Acceptance criteria

- `OpenSSL::PKey::EC.generate("sect571r1")` returns a key whose `group.curve_name`
  is `sect571r1` (GF(2^m) curve arithmetic, at least enough for keygen).
- The `it.skip` "raises a JWT::EncodeError" (unsupported curve) in
  `packages/jwt/test/jwa/ecdsa-spec.test.ts` is unskipped and passes.
