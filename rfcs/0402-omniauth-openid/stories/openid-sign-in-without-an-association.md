---
title: "Carry on without an association when an OpenID provider refuses one, as ruby-openid does"
status: draft
updated: 2026-12-22
rfc: "0402-omniauth-openid"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

When ruby-openid gets no association from a provider, the sign-in carries on
without one. `AssociationManager#request_association` logs the error and returns
`nil` (`vendor/ruby-openid/v2.9.2/lib/openid/consumer/associationmanager.rb:200-222`),
`Consumer#begin_without_discovery` builds the request with no `assoc_handle`
(`consumer.rb:249-263`), and `IdResHandler#check_signature` asks the provider with
`check_authentication` when the store holds no association for the handle
(`consumer/idres.rb:205-240`).

`Rack::OpenID` fails the sign-in instead. In `packages/omniauth-openid/lib/rack/openid.ts` on main
after trails#11724, the `npmHooks.associate` wrapper (line 136) passes the error to
npm, and the request becomes a `MissingResponse`. On the way back,
`Consumer#complete` builds `new openid.RelyingParty(currentUrl, null, false, false, [])`
(line 540), whose `stateless = false` makes npm refuse a handle that is not stored
with `Invalid association handle` (`openid.js`, `_checkSignatureUsingAssociation`).
So a provider with no association support cannot be used at all, and a sign-in
whose stored association is gone fails.

npm already has the pieces: `stateless = true` skips `associate` in `authenticate`
and verifies through `_checkSignatureUsingProvider`. RFC 0399 § 3 keeps ruby-openid
unported, so converge by wrapping npm. Found by reading both sources during the
review of trails#11724; not reproduced against a live provider.

## Acceptance criteria

- [ ] `CheckIDRequest#redirectUrl` answers a redirect with no `openid.assoc_handle`
      when the association fails, and does not retry a weaker session.
- [ ] `Consumer#complete` verifies through the provider's `check_authentication`
      when the store has no association for the handle, and still refuses a bad
      signature when it has one. `checkForFields` runs first in both cases.
- [ ] The `check_authentication` request goes only to an endpoint found by discovery
      on the claimed identifier, never to an unverified `openid.op_endpoint`.
- [ ] Tests in `packages/omniauth-openid/test/rack/openid.trails.test.ts` sign in
      through `test/support/rots.ts` with associations refused, and fail on the
      current code.
