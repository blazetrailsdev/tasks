---
title: "Create @blazetrails/omniauth: enrollment, version.rb and KeyStore"
status: ready
updated: 2026-12-17
rfc: "0376-omniauth-gem-port"
cluster: oa-core
packages: ["omniauth"]
deps: ["hashie-mash"]
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 3. `vendor/omniauth/v2.4.2/lib/omniauth/version.rb` (3) and `key_store.rb` (14),
spec `spec/omniauth/key_store_spec.rb` (3 examples). Runtime deps per
`vendor/omniauth/v2.4.2/omniauth.gemspec:8-11`.

## Acceptance criteria

- [ ] `packages/omniauth` exists, published, depending on `@blazetrails/hashie`,
      `@blazetrails/rack`, `@blazetrails/rack-protection`,
      `@blazetrails/ruby-compat`; `compareApi` / `compareTests` turned on.
- [ ] `KeyStore` ported over `Mash`; its 3 examples pass.
