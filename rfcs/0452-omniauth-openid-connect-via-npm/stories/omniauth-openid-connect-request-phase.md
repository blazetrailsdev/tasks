---
title: "Port the omniauth_openid_connect strategy's options, authorize URL, discovery and logout"
status: in-progress
updated: 2026-12-28
rfc: "0452-omniauth-openid-connect-via-npm"
cluster: oidc-strategy
packages: ["omniauth-openid-connect"]
deps:
  - omniauth-openid-connect-client-adapter
deps-rfc: []
est-loc: 750
priority: null
pr: trails#11974
claim: "2026-12-28T02:57:02Z"
assignee: "0452-omniauth-openid-connect"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 7 and 8. Port these parts of `lib/omniauth/strategies/openid_connect.rb`: options `:17-73`,
`client`, `config` and `request_phase` `:108-120`, `other_phase` `:158-165`, `end_session_uri` and
`authorize_uri` `:171-209`, `pkce_authorize_params` `:227-233`, `issuer` and `discover!` `:247-261`,
`client_options` to `session` `:368-405`, `redirect_uri` to `logout_path_pattern` `:430-451`, and the
camelization at `:508`.

Tests: `test/strategy_test_case.rb`, `test/test_helper.rb`, and the tests in
`test/lib/omniauth/strategies/openid_connect_test.rb` for the request phase, logout, options, state, nonce
and PKCE. They stub `OpenIDConnect::Client`, `Discovery::Provider` and `Config`, so stub the adapter's
classes the same way.

- The gem's helper makes a 512-bit RSA key. `packages/jwt/lib/jwa/rsa.ts` refuses to sign with fewer than
  2048 bits, so make one 2048-bit key per file.
- `packages/omniauth-openid/lib/omniauth/strategies/open-id.ts` shows how a strategy is seated and given its
  camelization.
- `decode` (`:426-428`) calls `UrlSafeBase64`, a constant that no dependency of the gem defines, and nothing
  calls it. Port it with the base64url decoding it means.

## Acceptance criteria

- [ ] Those tests are ported with their names and matched by `parity:test`.
- [ ] `provider("openid_connect", …)` finds the strategy, and the request phase through the mounted middleware
      redirects to the configured authorize URL.
- [ ] **State.** A fresh one is stored for each request. A `state` callback is awaited, with and without the
      `env` argument, and its value is what is stored and sent.
- [ ] **Nonce.** A fresh one is stored for each request. `sendNonce: false` sends and stores none.
- [ ] **PKCE.** Off by default. When on, the verifier is stored and only its S256 challenge is in the URL. A custom
      verifier and custom `pkceOptions` work, and a promise from either is awaited.
- [ ] `allowAuthorizeParams` forwards only the parameters it names, and cannot replace `state`, `nonce`,
      `scope`, `response_type` or one from `extraAuthorizeParams`. With
      `sendNonce: false`, `nonce` still counts as present (`:189`, `:198`), so it is not forwarded either.
- [ ] Discovery fills the five endpoints once per request, and a failed attempt is not remembered.
- [ ] Logout redirects to the discovered endpoint, with `post_logout_redirect_uri` when set, and passes the
      request to the app when there is no valid endpoint.
- [ ] `display`, `maxAge`, `uiLocales` and `idTokenHint` are defined and have no effect, as in the gem. The
      package README says so.
