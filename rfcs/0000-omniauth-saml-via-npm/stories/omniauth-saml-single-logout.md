---
title: "Port single logout, started by the app or by the identity provider"
status: draft
updated: 2026-12-26
rfc: "0000-omniauth-saml-via-npm"
cluster: saml-strategy
packages: ["omniauth-saml"]
deps:
  - omniauth-saml-sign-in-strategy
deps-rfc: []
est-loc: 980
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 5.4 to 5.6. Port the rest of `lib/omniauth/strategies/saml.rb`: the validator lambda
`:31-46`, the `/slo` and `/spslo` branches of `other_phase` `:95-102`, `slo_relay_state` and its
helpers `:184-214`, `handle_logout_response` `:216-229`, `handle_logout_request` `:231-247`,
`generate_logout_request` `:250-266`, and `:295-323`.

The adapter gains `Logoutrequest` and `SloLogoutresponse` over node-saml, and `Logoutresponse` and
`SloLogoutrequest` written by us. node-saml's validators cannot serve the last two: one requires an
embedded signature, the other always inflates, and the gem's specs post plain unsigned base64.

- Ruby: `slo_logoutrequest.rb:175-345`, `logoutresponse.rb:113-280`, and `utils.rb` for the
  query-string signature.
- Specs: `spec/omniauth/strategies/saml_spec.rb:26-80`, `:345-575`.

The validator lambda relies on `URI.parse` raising for a backslash. Use ruby-compat's `URI`: the global `URL`
reads `/\host` as another host.

## Acceptance criteria

- [ ] The specs in those ranges are ported and matched, and `parity:api` reports 100% for the package.
- [ ] **Logout request from the identity provider.** With a `Signature` parameter: a good one is
      accepted; a bad one, one from another key, one with an unknown `SigAlg`, and one whose
      `RelayState` was changed are rejected. The session is not cleared on any rejection.
- [ ] `security.lowercaseUrlEncoding` (`utils.rb:211-238`): a signature made over lowercase percent-encoding is accepted
      with it on and rejected with it off.
- [ ] `security.checkIdpCertExpiration` rejects a LogoutRequest signed with an expired certificate.
- [ ] `soft`: an invalid LogoutRequest gives the strategy's own error with the fault in it by
      default, and ruby-saml's error directly when `soft` is false.
- [ ] A request whose `NameID` is not the session's `saml_uid` is rejected, signed or not. So is one
      with a `NameID` sent to a session that has no `saml_uid`.
- [ ] `NotOnOrAfter`, the issuer (when `idpEntityId` is set), version, status and schema are checked on
      each message as ruby-saml checks them, with a rejected case each.
- [ ] A test records that an unsigned request with the right `NameID` is accepted, and that a
      LogoutResponse's signature is not checked, as in the gem.
- [ ] **Logout started by the app.** The request's id is stored in `saml_transaction_id` and is the id in
      the message sent. A response with another `InResponseTo` is rejected and leaves the session as it
      was; the right one removes the three session keys.
- [ ] `RelayState`: a relative path is followed. `//host`, `/\host`, an absolute URL, `javascript:` and an
      unparsable value fall back to `sloDefaultRelayState`. A custom validator is awaited, and one that
      resolves to `false` rejects.
- [ ] An empty `RelayState` appears in an unsigned URL and is left out of a signed one.
- [ ] `logoutRequestsSigned` and `logoutResponsesSigned` each sign only their own message.
- [ ] `/slo` and `/spslo` return 501 when `sloEnabled` is false, and `/spslo` does without
      `idpSloServiceUrl`.
- [ ] DOCTYPE and oversized logout messages are rejected, as for a response.
