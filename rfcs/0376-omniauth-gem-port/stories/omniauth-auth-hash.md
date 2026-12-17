---
title: "omniauth: port AuthHash and InfoHash"
status: ready
updated: 2026-12-17
rfc: "0376-omniauth-gem-port"
cluster: oa-core
packages: ["omniauth"]
deps: ["omniauth-package-setup"]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 5: `vendor/omniauth/v2.4.2/lib/omniauth/auth_hash.rb` (79; `InfoHash#name`
`:33-39`). Spec `spec/omniauth/auth_hash_spec.rb` (34 examples). RFC Open
question 4: auth-hash keys a strategy sets are camelCase (`firstName`,
`rawInfo`); a provider's raw payload keeps its own spelling.

## Acceptance criteria

- [ ] `InfoHash#name` is an accessor; `isName`, `isValid()` as RFC § 5.
- [ ] `slice` / `except` / `select` / `reject` mark their result as a subset.
- [ ] The `InfoHash` readers and `AuthHash`'s standard keys use the camelCase
      spellings; `auth.info.firstName` reads through the `Mash` trap.
- [ ] All 34 examples ported and passing.
