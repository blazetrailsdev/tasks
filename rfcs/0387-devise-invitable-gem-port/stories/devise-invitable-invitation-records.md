---
title: "devise_invitable: port Invitation, AcceptanceToken, Inviter and models/authenticatable"
status: in-progress
updated: 2026-12-22
rfc: "0387-devise-invitable-gem-port"
cluster: invitable-models
packages: ["devise-invitable"]
deps: ["devise-invitable-config-and-add-module"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11727
claim: "2026-12-22T21:09:11Z"
assignee: "devise-invitable-invitation-records"
blocked-by: null
closed-reason: null
---

## Context

The 3.x separate-invitations design:
`lib/devise_invitable/invitation.rb` (127; `class Invitation < invitation_base`
at `:11`, `pending?` `:69`, `deliver` / `deliver_later` `:84-90`,
`self.digest_for` `:106`), `acceptance_token.rb` (58), `inviter.rb` (62) and
`models/authenticatable.rb` (17). The `devise_invitations` table comes from
`lib/generators/active_record/templates/create_devise_invitations.rb`.

## Acceptance criteria

- [ ] All four files ported at their Rails paths and names; `invitation_base`
      resolves to `ActiveRecord::Base` (Mongoid arm dropped, RFC Non-goals).
- [ ] The test schema gains `devise_invitations` exactly as the template creates
      it, in the devise-invitable test app, not a bespoke table.
- [ ] `parity:api:calls` / `:calls:args` clean for the four files.
