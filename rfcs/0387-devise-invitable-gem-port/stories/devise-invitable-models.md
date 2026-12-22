---
title: "devise_invitable: port Devise::Models::Invitable"
status: in-progress
updated: 2026-12-22
rfc: "0387-devise-invitable-gem-port"
cluster: invitable-models
packages: ["devise-invitable"]
deps: ["devise-invitable-invitation-records"]
deps-rfc: []
est-loc: 700
priority: null
pr: trails#11727
claim: "2026-12-22T21:09:24Z"
assignee: "devise-invitable-models"
blocked-by: null
closed-reason: null
---

## Context

`lib/devise_invitable/models.rb` (852): `module Invitable` (`:27`), instance
API from `current_invitation` (`:128`) through `revoke_invitation!` (`:428`),
private helpers `:440-590`, and `ClassMethods` (`:593`: `_invite` `:616`,
`invite!` `:671`, `accept_invitation!`, `find_by_invitation_token`, the
`Models.config` options). RFC § Design 3: a plain-object concern bound onto
open-set application models through `rbCallSuper`, saves async.

## Acceptance criteria

- [ ] Every method ported under its Rails name; predicates as `is*`
      (`isInvitationAccepted`, `isValidInvitation`), value predicates as Rails
      has them.
- [ ] `reload`, `valid_password?`, `active_for_authentication?`,
      `inactive_message`, `password_required?` reach devise's implementations
      through `rbCallSuper`, not a copied body.
- [ ] `invite!`, `accept_invitation!`, `revoke_invitation!` are async and every
      caller awaits.

## Notes

The largest story; if it exceeds the PR ceiling, ship instance methods first
and file `ClassMethods` as a sibling story.
