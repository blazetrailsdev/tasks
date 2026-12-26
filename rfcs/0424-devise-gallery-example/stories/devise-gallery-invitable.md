---
title: "devise-gallery: invitations"
status: in-progress
updated: 2026-12-26
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["devise-invitable"]
deps: ["devise-gallery-loads-every-plugin", "playground-boots-devise"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11905
claim: "2026-12-26T22:18:49Z"
assignee: "devise-gallery-invitable"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2. `Teammate` has no sign-up: a seeded teammate invites the rest. The
invitation views are `packages/devise-invitable/app/views/devise/invitations`.

## Acceptance criteria

- [ ] `db/seeds.ts` creates the first `Teammate`, and the page shows its email and password.
      In production the seeds do not create it. A "Reset this account" button restores its password
      and invitation limit while signed out. Its route is not drawn in production.
- [ ] A signed-in teammate invites an email address. The message opens, and accepting it
      sets a password and signs in.
- [ ] The page lists sent invitations as pending, accepted or expired, with a resend.
- [ ] `invitationLimit` is set, the remaining count is shown, and inviting past it is
      refused with the gem's message.
- [ ] The invited person can decline from the page the message links to, which removes the
      invitation.
- [ ] A demo button ages an invitation past `inviteFor`, and its link is then refused.
- [ ] Accepting while signed in as the person who invited explains what happened, since
      both share one browser session.
- [ ] Integration tests cover invite, accept, decline, resend, limit and expiry.
