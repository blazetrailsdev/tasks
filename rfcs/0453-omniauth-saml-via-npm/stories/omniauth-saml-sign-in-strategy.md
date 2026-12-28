---
title: "Port the omniauth-saml strategy: sign-in, auth hash and service provider metadata"
status: in-progress
updated: 2026-12-28
rfc: "0453-omniauth-saml-via-npm"
cluster: saml-strategy
packages: ["omniauth-saml"]
deps:
  - omniauth-saml-response-validations
deps-rfc: []
est-loc: 930
priority: null
pr: trails#11975
claim: "2026-12-28T04:25:42Z"
assignee: "omniauth-saml-sign-in-strategy"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 4, 5.5 and 7. Port `lib/omniauth/strategies/saml.rb` except the logout methods:
options `:14-52`, `request_phase` `:54-60`, `callback_phase` `:62-74`, `response_fingerprint`
`:77-86`, `other_phase` `:88-109` for the metadata path, `uid`, `info` and `extra` `:111-140`,
`mock_request_call` `:142-156`, the path helpers `:158-166`, `handle_response` `:168-182`, `with_settings` and the option
helpers `:268-293`, `:325-344`.

With it come the adapter's `Authrequest` (over `getAuthorizeUrlAsync`) and `Metadata` (written by
us, from `metadata.rb`).

Specs: `spec/omniauth/strategies/saml_spec.rb:82-343` and `:577-625`.

In trails:

- `packages/omniauth-openid/lib/omniauth/strategies/open-id.ts` shows how a strategy is seated
  on `OmniAuth.Strategies` and given its camelization.
- `self.inherited` (`:10-12`) registers a subclass. `packages/omniauth-oauth2` does this through its
  `defaultOptions` override; use the same.
- `packages/omniauth/lib/strategy/test-mode.ts:44` is the `mockRequestCall` that `:155` calls.

## Acceptance criteria

- [ ] The specs in those ranges are ported and matched by `parity:test`, and no method is missing
      from `parity:api` except the logout ones.
- [ ] `provider("saml", …)` signs a user in through the mounted middleware: the request phase redirects
      to the identity provider, and a signed response posted to the callback fills the auth hash and the
      two session keys.
- [ ] After a rejected response the session has no `saml_uid`, `omniauth.auth` is not set, and the
      failure key is `invalid-ticket`. Tests cover a bad signature, a bad fingerprint, an expired
      response and a missing `SAMLResponse`.
- [ ] `isValid` is awaited before any identity is read or stored.
- [ ] The authorize URL has no `RequestedAuthnContext` unless `authnContext` is set. With
      `authnRequestsSigned` it carries `SigAlg` and `Signature`, and the test verifies the
      signature with the public key; without it, neither is present even when a private key is set.
- [ ] `RelayState` and the other `idpSsoServiceUrlRuntimeParams` are forwarded, and no other request
      parameter is.
- [ ] A missing `uidAttribute` fails with the gem's message.
- [ ] The metadata announces the logout service with the configured URL and binding, HTTP-Redirect by default, and
      reads both from their older `assertionConsumerLogout…` names too. It lists the requested attributes.
- [ ] The metadata lists `certificate` and `certificateNew` for signing. It lists them for encryption only with
      `security.wantAssertionsEncrypted` (`metadata.rb:66-76`).
- [ ] The metadata validates against `saml-schema-metadata-2.0.xsd`, loaded from the five-file fixture directory that
      `omniauth-saml-package-and-settings` adds.
- [ ] The package README shows a working setup, lists the options that raise, and lists what `extra.responseObject`
      offers.
