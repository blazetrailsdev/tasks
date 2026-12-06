---
title: "jwt: port Claims and the claims/*.rb verifiers"
status: done
updated: 2026-12-06
rfc: "0268-jwt-full-parity"
cluster: jwt-claims-decode
packages: ["jwt"]
deps: []
deps-rfc: []
est-loc: 550
priority: null
pr: trails#11202
claim: "2026-12-06T20:59:30Z"
assignee: "jwt-claims-verifiers-port"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design, "Claims before tokens". These files under
`vendor/ruby-jwt/v3.3.1/lib/jwt/` are not ported: `claims/{audience,crit,
decode_verifier,expiration,issued_at,issuer,jwt_id,not_before,required,
subject}.rb` (31 methods), plus `claims/verifier.rb` (1 missing) and
`claims.rb` (3 methods, which `parity:api` currently credits to `error.ts`).

## Acceptance criteria

- The files above are ported to `packages/jwt/lib/claims/*.ts` and `claims.ts`.
  `Claims::Verifier::VERIFIERS` is complete.
- `spec/jwt/claims_spec.rb`, `claims/{audience,crit,expiration,issued_at,
issuer,jwt_id,not_before,numeric,required,verifier}_spec.rb` are ported:
  81 examples pass.
- `parity:api`: `claims*` rows are at 100%, and nothing is misplaced to `error.ts`.
