---
title: "devise: port the OmniAuth-independent omniauthable arm"
status: blocked
updated: 2026-12-03
rfc: "0273-devise-gem-port"
cluster: devise-controllers
packages: ["devise"]
deps: [devise-controller-base-and-sessions, omniauth-parity-closeout]
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: "OmniAuth support comes later (operator, 2026-12-03); waiting on an omniauth gem port"
closed-reason: null
---

## Context

RFC Open question 3, option (a). `vendor/devise/v5.0.4/lib/devise/models/omniauthable.rb`
(29), `lib/devise/omniauth/url_helpers.rb` (27),
`app/controllers/devise/omniauth_callbacks_controller.rb` (36). Tests
`test/omniauth/url_helpers_test.rb` (53), `test/integration/omniauthable_test.rb`
(182, mocks OmniAuth; port what does not need the gem).

## Acceptance criteria

- Files ported; tests ported to the extent they do not load `OmniAuth`, the
  rest parked per the operator's ruling on Open question 3.
- Blocked until that ruling.
