---
title: "omniauth: port AuthHash and InfoHash"
status: draft
updated: 2026-12-16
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
`:33-39`). Spec `spec/omniauth/auth_hash_spec.rb` (34 examples). Gated by RFC
Open question 4 (spelling of auth-hash keys).

## Acceptance criteria

- [ ] `InfoHash#name` is an accessor; `isName`, `isValid()` as RFC § 5.
- [ ] `slice` / `except` / `select` / `reject` mark their result as a subset.
- [ ] All 34 examples ported and passing.
