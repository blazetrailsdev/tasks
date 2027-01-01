---
title: "an-invitations-invitable-has-the-apps-model-type"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12176
claim: "2027-01-01T16:51:44Z"
assignee: "a-broadcast-partial-gets-its-record-as-a-typed-local"
blocked-by: null
closed-reason: null
---

## Context

`Invitation#invitable` is polymorphic (`belongs_to :invitable, polymorphic: true`), so Ruby answers a record of the app's own model. trails types it `InvitableRecord | null` (`packages/devise-invitable/lib/invitation.ts:39`), which an app's model does not overlap.

`examples/devise-gallery` therefore casts `(await invitation.invitable) as unknown as Teammate` in `app/controllers/demo/aged-invitations-controller.ts:14`, `app/controllers/invitations-controller.ts:39` and `app/helpers/invitations-helper.ts:18`. With a plain `as Teammate`: TS2352 "Conversion of type 'InvitableRecord | null' to type 'Teammate' may be a mistake because neither type sufficiently overlaps with the other"; with no cast: TS2339 "Property 'email' does not exist on type 'InvitableRecord'".

## Acceptance criteria

- [ ] The three reads have the type of the app's model with no cast to `unknown`: `Teammate` is assignable to `InvitableRecord`, or the invitation's type is taken from the class whose `sentInvitations` or `inviteBang` answered it.
- [ ] `pnpm examples:typecheck` and the devise-gallery tests pass.
