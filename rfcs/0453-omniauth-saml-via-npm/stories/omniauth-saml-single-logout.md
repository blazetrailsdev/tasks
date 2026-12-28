---
title: "Port single logout, started by the app or by the identity provider"
status: in-progress
updated: 2026-12-28
rfc: "0453-omniauth-saml-via-npm"
cluster: saml-strategy
packages: ["omniauth-saml"]
deps:
  - omniauth-saml-sign-in-strategy
  - omniauth-saml-logout-messages
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11975
claim: "2026-12-28T04:25:58Z"
assignee: "omniauth-saml-single-logout"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 5.6 and 7. Port the rest of `lib/omniauth/strategies/saml.rb`: the validator lambda `:31-46`, the
`/slo` and `/spslo` branches of `other_phase` `:95-102`, `slo_relay_state` and its helpers `:184-214`,
`handle_logout_response` `:216-229`, `handle_logout_request` `:231-247`, `generate_logout_request` `:250-266`,
and `:295-323`. The four message classes it calls come from `omniauth-saml-logout-messages`.

Specs: `spec/omniauth/strategies/saml_spec.rb:26-80`, `:345-575`.

The validator lambda relies on `URI.parse` raising for a backslash. Use ruby-compat's `URI`: the global `URL` reads
`/\host` as another host.

## Acceptance criteria

- [ ] The specs in those ranges are ported and matched, and `parity:api` reports 100% for the package.
- [ ] **Logout started by the identity provider.** A valid request runs `idpSloSessionDestroy`, awaited, and
      redirects with a response to that request's id. The callback does not run on any rejection.
- [ ] A request with a bad signature is rejected. So is one whose `NameID` is not the session's `saml_uid`, signed or
      not, and one with a `NameID` sent to a session that has no `saml_uid`.
- [ ] A test records that an unsigned request with the right `NameID` is accepted, as in the gem.
- [ ] An invalid request gives the strategy's own error with the fault in it, or ruby-saml's error when `soft` is
      false.
- [ ] **Logout started by the app.** The request's id is stored in `saml_transaction_id`. A response with another
      `InResponseTo` is rejected and leaves the session as it was. The right one removes the three session keys.
- [ ] `RelayState`: a relative path is followed. `//host`, `/\host`, an absolute URL, `javascript:` and an unparsable
      value fall back to `sloDefaultRelayState`. A custom validator is awaited, and one that resolves to `false`
      rejects.
- [ ] `/slo` and `/spslo` return 501 when `sloEnabled` is false, and `/spslo` does without `idpSloServiceUrl`.
