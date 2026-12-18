---
title: "omniauth: port KeyStore, AuthHash and InfoHash"
status: in-progress
updated: 2026-12-18
rfc: "0376-omniauth-gem-port"
cluster: oa-core
packages: ["omniauth"]
deps: ["hashie-mash", "omniauth-configuration"]
deps-rfc: []
est-loc: 420
priority: null
pr: trails#11548
claim: "2026-12-18T15:11:20Z"
assignee: "omniauth-auth-hash"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 5: `vendor/omniauth/v2.4.2/lib/omniauth/auth_hash.rb` (79; `InfoHash#name`
`:33-39`). Spec `spec/omniauth/auth_hash_spec.rb` (34 examples). RFC Open
question 4: auth-hash keys a strategy sets are camelCase (`firstName`,
`rawInfo`); a provider's raw payload keeps its own spelling.

Also `key_store.rb` (14) with `key_store_spec.rb` (3 examples), `utils_spec.rb:26-30`
(`merges hash subclasses`, which builds `KeyStore`s), and the parts of
`lib/omniauth.rb` that need `AuthHash`: the `mock_auth` default (`:48`),
`add_mock` and `mock_auth_for`.

## Acceptance criteria

- [ ] `InfoHash#name` is an accessor; `isName`, `isValid()` as RFC § 5.
- [ ] `slice` / `except` / `select` / `reject` mark their result as a subset.
- [ ] The `InfoHash` readers and `AuthHash`'s standard keys use the camelCase
      spellings; `auth.info.firstName` reads through the `Mash` trap.
- [ ] `KeyStore` ported over `Mash`.
- [ ] The `mock_auth` default, `add_mock` and `mock_auth_for` added to the
      configuration landed by `omniauth-configuration`.
- [ ] All 38 examples (34 `AuthHash`, 3 `KeyStore`, 1 `Utils`) ported and passing.
