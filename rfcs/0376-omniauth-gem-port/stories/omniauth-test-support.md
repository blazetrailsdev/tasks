---
title: "omniauth: port OmniAuth::Test (PhonySession, StrategyMacros, StrategyTestCase)"
status: in-progress
updated: 2026-12-20
rfc: "0376-omniauth-gem-port"
cluster: oa-core
packages: ["omniauth"]
deps: ["omniauth-builder-and-developer"]
deps-rfc: []
est-loc: 420
priority: null
pr: trails#11626
claim: "2026-12-20T16:20:49Z"
assignee: "omniauth-rfc-section-7-recheck-parked-examples"
blocked-by: null
closed-reason: null
---

## Context

`vendor/omniauth/v2.4.2/lib/omniauth/test.rb` (8), `test/phony_session.rb` (15),
`test/strategy_macros.rb` (29), `test/strategy_test_case.rb` (43); specs under
`spec/omniauth/test/` (47 examples, 7 run from the macros). The specs use
`OmniAuth::Strategies::Developer`.

## Acceptance criteria

- [ ] All four files ported; `StrategyMacros` produces Vitest examples whose
      names match the RSpec ones.
- [ ] The 47 examples pass.
