---
title: "omniauth: port OmniAuth::Strategy"
status: done
updated: 2026-12-19
rfc: "0376-omniauth-gem-port"
cluster: oa-core
packages: ["omniauth"]
deps: ["omniauth-strategy-modules"]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11570
claim: "2026-12-19T02:35:58Z"
assignee: "omniauth-strategy"
blocked-by: null
closed-reason: null
---

## Context

`vendor/omniauth/v2.4.2/lib/omniauth/strategy.rb` (461; `included` `:24-31`, `initialize`
`:50-68`) and the spec helper's `ExampleStrategy` (`spec/helper.rb`). RFC
§ Design 6: async dispatch, `rescue StandardError` idiom, async
`uid`/`info`/`credentials`/`extra`/`auth_hash`, `dup` / `path_probe`
through `rbObjDup`, hooks through a typed registry. RFC Open question 3: `initialize` (`:50-68`) is
inlined into each including class's constructor with an
`@inlinedFrom OmniAuth::Strategy#initialize` tag. Specs: `strategy/class_methods_spec.rb`,
`fetchers_spec.rb`, `test_mode_spec.rb` (17 examples).

## Acceptance criteria

- [ ] `Strategy` ported per RFC § 6; `provider "developer"` resolves through
      `constGet(OmniAuth.Strategies, …)` and raises the gem's `LoadError`.
- [ ] `OmniAuth::Strategy#initialize` added to the closed hook list in
      `packages/parity/eslint/inlined-from-placement.mjs`; `ExampleStrategy`'s
      constructor inlines the body with the tag, and
      `pnpm parity:api:inlined` is green.
- [ ] Failure types passed to `fail!` are kebab-case (the gem's own two, `invalid-host` and
      `authenticity-error`, `strategy.rb`) per RFC Open question 4; Rack env keys
      (`omniauth.auth`, `omniauth.error.type`) stay verbatim.
- [ ] The 17 examples pass.
