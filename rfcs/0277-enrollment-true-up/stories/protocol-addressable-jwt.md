---
title: "addressable and jwt port their copy, coder and inspect hooks and join both protocol enrollments"
status: in-progress
updated: 2026-12-08
rfc: "0277-enrollment-true-up"
cluster: protocol
packages:
  - "addressable"
  - "jwt"
  - "parity"
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11250
claim: "2026-12-08T00:58:21Z"
assignee: "call-args-native-spelling-ts-receiver-type"
blocked-by: null
closed-reason: null
---

## Context

In the `enrollment-all` audit (trailmap `/audits/enrollment-all-20261206T035221Z.md`, measured at trails `9265476771`), adding these to `enrollment.protocolDefinition` reports:

- addressable `uri.rb`: `Addressable::URI#encode_with`, `#init_with`, `#initialize_copy`, `#inspect`, `#to_hash`
- jwt `jwk/key_base.rb`: `JWT::JWK::KeyBase#inspect`; `jwk/set.rb`: `JWT::JWK::Set#initialize_copy`

`init_with` follows CLAUDE.md § "A revived object copies a constructed instance".

## Acceptance criteria

- `pnpm parity:api` reports none of the missing members above, and `pnpm parity:api:calls` is green, with `addressable` and `jwt` added to both `enrollment.protocolDefinition` and `enrollment.protocolCall` in `parity.config.ts`.
- Each member is ported from the cited Ruby body by CLAUDE.md § "Fidelity is the job": `dup` / `initialize_copy` through `rbObjDup` and the `initializeCopy` hook, `inspect` matching Ruby's string.
