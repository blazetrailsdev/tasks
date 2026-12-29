---
title: "devise-failure-message-spells-kebab-keys-as-words"
status: draft
updated: 2026-12-29
rfc: "0309-devise"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

OmniAuth's failure keys are kebab-case in trails (`"invalid-ticket"`, `"invalid-credentials"`), as CLAUDE.md § Casing asks. Devise shows the key to the user through `humanize`, which turns `_` into a space and leaves `-` alone. So a refused sign-in reads `Could not authenticate you from SAML because "Invalid-ticket".`, where Ruby gives `"Invalid ticket"`.

- Rails: `vendor/devise/v5.0.4/app/controllers/devise/omniauth_callbacks_controller.rb:21-27`, `failure_message`, whose fallback is `omniauth.error.type`. `vendor/devise/v5.0.4/test/integration/omniauthable_test.rb:180` expects `"Invalid credentials"`.
- trails: `packages/devise/lib/app/controllers/devise/omniauth-callbacks-controller.ts`, `failureMessage`.
- Keys that reach it: `failBang("invalid-ticket", …)` in `packages/omniauth-saml/lib/omniauth/strategies/saml.ts`, and `failBang("invalid-credentials", …)`, `failBang("failed-to-connect", …)` and others in the other strategies.
- `packages/devise/test/app/controllers/devise/controllers.trails.test.ts:155` sets `invalid_credentials`, with an underscore, so it does not see this.
- Found in `examples/devise-gallery/test/integration/provider-callbacks.test.ts`, "shows a rejected answer's reason, without a token", whose pattern accepts either wording.

## Acceptance criteria

- [ ] A kebab-case `omniauth.error.type` shows as words, such as `"Invalid ticket"`, in Devise's failure message.
- [ ] A Devise test uses the kebab-case key that a strategy sends, and fails on today's code.
- [ ] The gallery's test asserts the exact message.
