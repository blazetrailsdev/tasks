---
title: "Create @blazetrails/omniauth: enrollment and version.rb"
status: in-progress
updated: 2026-12-18
rfc: "0376-omniauth-gem-port"
cluster: oa-core
packages: ["omniauth"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11544
claim: "2026-12-18T02:53:59Z"
assignee: "omniauth-package-setup"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 3. `vendor/omniauth/v2.4.2/lib/omniauth/version.rb` (3). Runtime deps per
`vendor/omniauth/v2.4.2/omniauth.gemspec:8-11`. `key_store.rb` needs `Mash`, so it
lands with `omniauth-auth-hash`; this story does not wait for `hashie-mash`.

## Acceptance criteria

- [ ] `packages/omniauth` exists, published, depending on `@blazetrails/hashie`,
      `@blazetrails/rack`, `@blazetrails/rack-protection`,
      `@blazetrails/ruby-compat`; `compareApi` / `compareTests` turned on.
- [ ] `version.rb` ported.
