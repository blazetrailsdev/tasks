---
title: "omniauth: port OmniAuth::Strategy"
status: draft
updated: 2026-12-16
rfc: "0376-omniauth-gem-port"
cluster: oa-core
packages: ["omniauth"]
deps: ["omniauth-strategy-modules"]
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/omniauth/v2.4.2/lib/omniauth/strategy.rb` (461; `included` `:24-31`, `initialize`
`:50-68`) and the spec helper's `ExampleStrategy` (`spec/helper.rb`). RFC
§ Design 6: async dispatch, `rescue StandardError` idiom, async
`uid`/`info`/`credentials`/`extra`/`auth_hash`, `dup` / `path_probe`
through `rbObjDup`, hooks through a typed registry. `initialize`'s shape is
RFC Open question 3. Specs: `strategy/class_methods_spec.rb`,
`fetchers_spec.rb`, `test_mode_spec.rb` (17 examples).

## Acceptance criteria

- [ ] `Strategy` ported per RFC § 6; `provider "developer"` resolves through
      `constGet(OmniAuth.Strategies, …)` and raises the gem's `LoadError`.
- [ ] The 17 examples pass.
