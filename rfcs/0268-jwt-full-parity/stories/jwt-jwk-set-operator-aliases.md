---
title: "jwt: JWK::Set operator aliases (|, +, <<) via OPERATOR_SPELLING pins"
status: in-progress
updated: 2026-12-08
rfc: "0268-jwt-full-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11249
claim: "2026-12-08T00:57:54Z"
assignee: "jwt-jwk-set-operator-aliases"
blocked-by: null
closed-reason: null
---

## Context

`vendor/ruby-jwt/v3.3.1/lib/jwt/jwk/set.rb:73-75` aliases `|` and `+` to `union` and `<<` to `add`. trails#11228 ported `union` and `add` but none of the three operator aliases. `set_spec.rb` "when called via \"|\" operator" and `.select!` (`jwks << ...`) call `union` / `add` in `packages/jwt/test/jwk/set-spec.test.ts`. The repo spells a Ruby operator as a named member pinned per class in `OPERATOR_SPELLING_BY_FQN` (`packages/parity/lib/api-compare/operator-order-spelling.ts`).

## Acceptance criteria

- `JWT::JWK::Set` gets pins in `OPERATOR_SPELLING_BY_FQN` for `|` and `+` (the union spelling) and for `<<` (the add/append spelling), following the convention the collectors use. The aliases are members that reach the ported methods.
- `set-spec.test.ts`'s `"|" operator` and `<<` sites call the alias spellings.
- `pnpm parity:api:extra --package jwt` shows no new extra surface.
