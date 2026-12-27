---
title: "Port Entra ID sign-in with a certificate"
status: in-progress
updated: 2026-12-27
rfc: "0447-omniauth-entra-id-gem-port"
cluster: entra-strategy
packages: ["omniauth-entra-id"]
deps:
  - omniauth-entra-id-claims
  - ruby-compat-openssl-pkcs12
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11938
claim: "2026-12-27T04:23:11Z"
assignee: "omniauth-entra-id-certificate"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2 and 3. `lib/omniauth/strategies/entra_id.rb:38-44` and `:211-237` at
`ba24e3d4`, and `spec/omniauth/strategies/entra_id_spec.rb:83-144`, which stubs the file
and `OpenSSL::PKCS12`.

ruby-compat's `File.read` returns text unless `encoding: "ASCII-8BIT"` is given
(`packages/ruby-compat/lib/file.ts:738-757`), and a PKCS #12 file is binary.

The assertion's `aud` always uses `https://login.microsoftonline.com`, even with another
`base_url` (`:217`). `x5t` is the SHA-1 of the certificate in standard base64, not
base64url (`:234`). Both are the gem's behaviour and are kept.

## Acceptance criteria

- [ ] With `certificatePath` and `tenantId`, the token request carries
      `client_assertion`, `client_assertion_type`, `tenant` and `client_id`, and no
      secret.
- [ ] The assertion is signed with RS256, verifies against the certificate, and carries
      the gem's claims and its `x5c` and `x5t` headers. It expires after 300 seconds and
      has a new `jti` each time.
- [ ] A secret wins when both are given. A certificate without a tenant raises the gem's
      `ArgumentError`.
- [ ] A test signs in with a real `.p12` file, in addition to the stubbed examples.
- [ ] `parity:api` and `parity:test` report 100% for the package.
