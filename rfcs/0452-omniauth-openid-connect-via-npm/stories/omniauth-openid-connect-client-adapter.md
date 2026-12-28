---
title: "Discovery, WebFinger, token and user-info requests over oauth4webapi"
status: in-progress
updated: 2026-12-28
rfc: "0452-omniauth-openid-connect-via-npm"
cluster: oidc-adapter
packages: ["omniauth-openid-connect"]
deps:
  - omniauth-openid-connect-package-and-tokens
deps-rfc: []
est-loc: 930
priority: null
pr: trails#11974
claim: "2026-12-28T02:57:02Z"
assignee: "0452-omniauth-openid-connect"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 5, 6.1 and 6.2, and open question 1. The adapter classes in this story, and their Ruby originals:

- `OpenIDConnect::Client`: `openid_connect/client.rb` over `rack/oauth2/client.rb` (`authorization_uri`,
  `access_token!`, `authenticated_context_from`, `absolute_uri_for`, `handle_response`).
- `OpenIDConnect::AccessToken`: `openid_connect/access_token.rb`.
- `Discovery::Provider::Config`: `openid_connect/discovery/provider/config.rb`, `config/resource.rb` over
  `swd/resource.rb`, `config/response.rb`.
- `Discovery::Provider.discover!`: `openid_connect/discovery/provider.rb` over `webfinger/request.rb`.
- `Rack::OAuth2::Client::Error`, `DiscoveryFailed` and the `HttpError` family.

npm functions used: `discoveryRequest`, `processDiscoveryResponse`, `genericTokenEndpointRequest`,
`processGenericTokenEndpointResponse`, `userInfoRequest`, `processUserInfoResponse`, `ClientSecretBasic`,
`ClientSecretPost`. They call the global `fetch`, so the stub in
`packages/omniauth-oauth2/test/support/webmock.ts` works on them.
`packages/oauth2/lib/connection.ts:435-459` shows how to sort `fetch` errors.

## Acceptance criteria

- [ ] **The ID token never goes through oauth4webapi.** It is taken out of the token response first and returned
      as the raw string. A test shows a forged one is returned unjudged by the adapter, so that the strategy's
      own check is what rejects it.
- [ ] **A user-info response of type `application/jwt` is rejected.** oauth4webapi would return its claims without
      verifying them.
- [ ] **User-info `sub`**, if open question 1 is settled as (a). `processUserInfoResponse` must be given an expected
      `sub` or told to skip the check. `userinfo` passes the `sub` of the ID token that the access token
      holds, and a mismatch raises. It skips the check only when there is no ID token. If the question is settled
      as (b), it always skips. A response with no `sub` is rejected either way.
- [ ] `userinfo` does not verify the ID token it reads `sub` from. The strategy has done so by then
      (`openid_connect.rb:286`).
- [ ] **Discovery.** The issuer must equal the one asked for exactly: a trailing slash, another case and an explicit
      `:443` are each rejected. `issuer`, `authorization_endpoint`, `jwks_uri`, `response_types_supported`,
      `subject_types_supported` and `id_token_signing_alg_values_supported` are required, and every endpoint must be
      a URL. A redirect, a non-200 status and invalid JSON raise `DiscoveryFailed`.
- [ ] **HTTPS.** A discovery document from an `https` issuer that lists an `http:` endpoint is rejected, and no
      request is sent to that endpoint. So is an `http:` issuer found through WebFinger. An `http:` issuer or
      endpoint that the app configured works.
- [ ] WebFinger finds the issuer for a host, a host with a port, an `acct:` identifier and an email address.
- [ ] `authorizationUri` gives the same string as Ruby: parameters sorted, blank ones dropped, spaces as `%20`,
      `openid` added to the scope when missing, and an existing query kept.
- [ ] Client authentication: `basic` (form-encoded id and secret), `basic_without_www_form_urlencode`,
      `jwt_bearer` with a private key and with the secret, and credentials in the body for any other value.
      `mtls`, `mtls_basic` and `saml2_bearer`, and `clientOptions.certificate`, raise and name themselves.
- [ ] With no authorization code set, the grant is `client_credentials`, as the gem's
      `test_option_client_auth_method` expects.
- [ ] Status 201 and null members are accepted in a token response. A token type other than bearer is rejected.
- [ ] A token error raises `Rack::OAuth2::Client::Error` with the body's `error` in `response`, with and
      without a `WWW-Authenticate` header, and with `Unknown` for a body that is not JSON.
- [ ] A timeout raises `Timeout::Error`; a DNS failure or refused connection raises `SocketError`.
- [ ] No error message contains the client secret, the code or a token.
