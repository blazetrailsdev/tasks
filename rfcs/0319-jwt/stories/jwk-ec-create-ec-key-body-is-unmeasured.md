---
title: "jwk-ec-create-ec-key-body-is-unmeasured"
status: draft
updated: 2027-01-02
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

Once `parity:api` reads a `declare` class property as a declaration without a body (`declare-class-property-is-not-extracted-as-bodyless`, RFC 0492), these names have only a `declare` in the file their Rails file maps to, so they count as declaration-only:

- `packages/jwt/lib/jwk/ec.ts:217` `declare private createEcKey`

Rails: `vendor/ruby-jwt/v3.3.2/lib/jwt/jwk/ec.rb:168,190` (`JWT::JWK::EC#create_ec_key`), which is defined in both arms of an `if ::JWT.openssl_3?`. The port assigns `EC.prototype.createEcKey` in both arms of `if (isOpenssl3())` (`ec.ts:262,282`), which the extractor does not read.

## Acceptance criteria

- [ ] The extractor reads the conditional prototype assignment, or the port takes a form it reads, and the bodies are compared.
- [ ] The names leave the `DeclOnly` column of `pnpm parity:api --package jwt`, with no baseline row added.
