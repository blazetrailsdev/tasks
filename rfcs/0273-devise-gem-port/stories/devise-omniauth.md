---
title: "devise: port the OmniAuth-independent omniauthable arm"
status: done
updated: 2026-12-20
rfc: "0273-devise-gem-port"
cluster: devise-controllers
packages: ["devise"]
deps: [devise-controller-base-and-sessions, omniauth-parity-closeout]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11641
claim: "2026-12-20T21:16:21Z"
assignee: "devise-omniauth"
blocked-by: null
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
