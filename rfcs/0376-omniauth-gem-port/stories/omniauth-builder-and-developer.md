---
title: "omniauth: port Builder and the Developer strategy"
status: ready
updated: 2026-12-17
rfc: "0376-omniauth-gem-port"
cluster: oa-core
packages: ["omniauth"]
deps: ["omniauth-strategy"]
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/omniauth/v2.4.2/lib/omniauth/builder.rb` (54), `strategies/developer.rb` (56); specs
`builder_spec.rb`, `strategies/developer_spec.rb` (26 examples).

## Acceptance criteria

- [ ] `Developer`'s constructor inlines `Strategy#initialize` with an
      `@inlinedFrom OmniAuth::Strategy#initialize` tag (RFC Open question 3).
- [ ] `OmniAuth::Builder` is a Rack builder over `@blazetrails/rack`;
      `Developer` is seated on `OmniAuth.Strategies`.
- [ ] `Builder#provider` (`builder.rb`) resolves `provider "developer"` through
      `constGet(OmniAuth.Strategies, camelize(name), false)` and turns a `NameError`
      into the gem's `LoadError` (RFC § 6); moved here from `omniauth-strategy`.
- [ ] The 26 examples pass.
