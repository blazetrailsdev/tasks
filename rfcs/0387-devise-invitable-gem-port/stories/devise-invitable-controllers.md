---
title: "devise_invitable: port InvitationsController and DeviseInvitable::RegistrationsController"
status: in-progress
updated: 2026-12-22
rfc: "0387-devise-invitable-gem-port"
cluster: invitable-controllers-mailer
packages: ["devise-invitable"]
deps: ["devise-invitable-models", "devise-invitable-engine-and-mapping"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11727
claim: "2026-12-22T21:08:42Z"
assignee: "devise-invitable-controllers"
blocked-by: null
closed-reason: null
---

## Context

`app/controllers/devise/invitations_controller.rb` (124; actions `new` `:12`,
`create` `:18`, `edit` `:39`, `update` `:46`, `destroy` `:72`; protected
helpers `:80-121`) and
`app/controllers/devise_invitable/registrations_controller.rb` (22). Both
subclass the ported `DeviseController` / `Devise::RegistrationsController`.

## Acceptance criteria

- [ ] Both controllers ported; actions keep their Rails names; the
      `prepend_before_action` / `before_action` chain is in Rails' order.
- [ ] `test/functional/registrations_controller_test.rb` (6) ported and passing.
