---
rfc: "0000-omniauth-openid-connect-via-npm"
title: "@blazetrails/omniauth-openid-connect: port the omniauth_openid_connect strategy over npm oauth4webapi and @blazetrails/jwt, which stand in for the openid_connect gem"
status: draft
created: 2026-12-26
updated: 2026-12-26
owner: "@deanmarano"
packages:
  - omniauth-openid-connect
clusters:
  - oidc-adapter
  - oidc-strategy
related-rfcs:
  - "0399-omniauth-openid-via-npm"
  - "0451-omniauth-google-oauth2-gem-port"
  - "0376-omniauth-gem-port"
  - "0268-jwt-full-parity"
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — Sign in with any OpenID Connect provider: `omniauth_openid_connect` over npm `oauth4webapi`

## Summary

Port `omniauth_openid_connect` 0.8.2 (`OmniAuth::Strategies::OpenIDConnect`) and its tests to a new
package, `@blazetrails/omniauth-openid-connect`. The strategy is ported faithfully. The `openid_connect`
gem is not ported: an adapter with the surface the strategy calls stands in for it.

- npm `oauth4webapi` 3.8.9 makes the discovery, token and user-info requests.
- **`@blazetrails/jwt` verifies ID tokens, not npm `jose`.** § 3 gives the evidence.

## Motivation

- **One strategy covers most providers.** Okta, Keycloak, Entra ID, Auth0, Google and most company
  identity servers speak OpenID Connect. The provider RFCs (0446 to 0451) each cover one vendor.
- **It is a widely used gem.** RubyGems counted 38.1M downloads on 2026-12-26.
- **The gem's own dependencies are large.** `openid_connect` 2.5.0 is 1,214 lines and brings `json-jwt`
  (1,109), `rack-oauth2` (1,861), `swd` (213), `webfinger` (188) and Faraday.
- **Both of its known advisories are in what this port must get right**: an unsigned ID token was accepted
  (GHSA-v3c3-mm3g-r46r, fixed in 0.8.2), and a callback parameter could replace the session's nonce
  (GHSA-f933-58j6-h68w, fixed in 0.8.1).

## Design

### 1. Source

| Item            | Value                                                                                              |
| --------------- | -------------------------------------------------------------------------------------------------- |
| Repository, tag | `omniauth/omniauth_openid_connect`, `v0.8.2` (2026-11-30)                                          |
| Commit          | `c459542f643ae2cb999c126078ad90d02a09b1dd`                                                         |
| Licence         | MIT (`LICENSE.txt`)                                                                                |
| Library         | 534 lines in 5 files. `strategies/openid_connect.rb` is 508, 389 of code                           |
| Tests           | Minitest with mocha: 1,087 lines, 844 of code, 59 tests, plus a 97-line case and a 27-line helper  |
| Published gem   | Ships its tests. Its files match the tag                                                           |
| Runtime deps    | `omniauth >= 1.9, < 3`, `openid_connect ~> 2.2`, `ostruct ~> 0.6.3` (declared, not used in `lib/`) |

The gems read, not ported, all MIT:

| Gem              | Tag       | Commit                                     |
| ---------------- | --------- | ------------------------------------------ |
| `openid_connect` | `v2.5.0`  | `3368bd4ed17dc819b24dca1a3718f302a0773c02` |
| `json-jwt`       | `v1.17.2` | `5fc6faed950f9dff9fd41ca663cf35ef12f46575` |
| `rack-oauth2`    | `v2.3.0`  | `de0c89d07dda8113d692386c6a99c44a66155fc8` |
| `swd`            | `v2.0.3`  | `7e5f51caada77c431ff1c70e616e8c4d150b9a5a` |
| `webfinger`      | `v2.1.3`  | `1a50eed0d083f4d0a8388066ebf95eb060856abd` |

Unqualified line numbers below are in `lib/omniauth/strategies/openid_connect.rb` at the tag.

### 2. `oauth4webapi`

| Item             | `oauth4webapi`                                                               |
| ---------------- | ---------------------------------------------------------------------------- |
| Version, licence | 3.8.9, MIT                                                                   |
| Dependencies     | None                                                                         |
| Runtimes         | Node, Deno, Bun, browsers, Workers. ESM only. It uses `fetch` and Web Crypto |
| Maintenance      | Active: one maintainer (panva), 0 open issues                                |
| Advisories       | None, past or present. `npm audit` reports 0                                 |

It is a set of functions, not a client object, so the adapter keeps the state that
`OpenIDConnect::Client` keeps.

### 3. `@blazetrails/jwt`, not `jose`

`jose` 6.3.1 is healthy: MIT, no dependencies, the same maintainer, and no advisory since 4.15.4. It fits
this gem badly. I ran each case through `jose`, `@blazetrails/jwt` and the Ruby gem:

| Case                                                 | Ruby gem       | `jose`                     | `@blazetrails/jwt`                   |
| ---------------------------------------------------- | -------------- | -------------------------- | ------------------------------------ |
| No `kid`, several keys (the gem has a test for this) | Tries each key | `JWKSMultipleMatchingKeys` | Works when each key is tried in turn |
| ES256K                                               | Accepted       | Not supported              | Accepted                             |
| PS256                                                | Accepted       | Supported                  | Accepted                             |
| RSA key under 2048 bits, verifying                   | Accepted       | Refused                    | Accepted                             |
| HMAC with an empty secret                            | Accepted       | Refused                    | Refused                              |
| Calling style                                        | Synchronous    | Asynchronous               | Synchronous                          |

`@blazetrails/jwt` already ships with trails, matches the gem's algorithms, and keeps `decode_id_token` as
synchronous as it is in Ruby once the key is loaded. `jose` would add a second JWT library.

**Two traps in `@blazetrails/jwt`**, both found by running it:

- **It compares algorithm names without case, and `none` always verifies**
  (`packages/jwt/lib/jwa/signing-algorithm.ts:29-31`, `jwa/none.ts:17-19`). A token with `"alg": "None"`
  passes the gem's guard, which compares with `none` exactly (`:305`), and then verifies with no signature.
  json-jwt refuses it. The adapter must allow exactly json-jwt's names, matched by case: `HS`, `RS`, `PS`
  and `ES` with 256, 384 and 512, and `ES256K`.
- **Passing keys of mixed types at once raises** on the first wrong type. The adapter tries keys one at a
  time, as `decode_with_each_key!` does (`:352-366`).

A key without a `kid` gets a SHA-256 key digest as its default in `@blazetrails/jwt` and an RFC 7638
thumbprint in json-jwt. The adapter passes `Thumbprint` as the `kidGenerator`.

**RFC 0451's open question 1 does not matter here.** That question is about `JWT.decode` taking a loader that
fetches. This gem fetches the key set first (`:211-219`) and then verifies, so the port awaits the keys
and calls a synchronous verify.

### 4. Package layout and parity

The layout copies `packages/omniauth-openid`:

- The entry is `lib/omniauth-openid-connect.ts`. `lib/omniauth/strategies/openid-connect.ts` and
  `lib/omniauth/openid-connect/errors.ts` hold the ported code.
- `lib/openid-connect/`, `lib/json-jwt/` and `lib/rack-oauth2/` are the adapter. They export only the classes
  the strategy names, under their Ruby names.
- `parity.config.ts` has six `sources` (`omniauth_openid_connect`, `openid_connect`, `json-jwt`, `rack-oauth2`,
  `swd`, `webfinger`) and one unit: `tsRoot` `lib/omniauth`, `privates: true`, `extraSurface: "rowless"`,
  `classPathSeats: true`.
- The adapter is outside the unit, so `parity:api` does not score it. Each exported class carries
  `/** @noRailsEquivalent PERMANENT */`, and `.trails.test.ts` files cover it.
- Every file of the five unported gems is a `PERMANENT` `unportedFiles` row naming what replaces it, with the
  `covered()` helper from `packages/omniauth-openid/parity.config.ts:3`. Their vendor entries have
  `compareApi` and `compareTests` off, as `ruby-openid`'s does (`vendor/sources.ts:2173-2191`).
- The provider name keeps the gem's spelling, `openid_connect`, for the reasons in RFC 0451 § 4.
- Options are camelCase and failure keys kebab-case (`csrf-detected`, `missing-id-token`,
  `invalid-jwt-algorithm`). An error code the provider sends, such as `access_denied`, stays as sent. So do
  claims, request parameters, and the session keys `omniauth.state`, `omniauth.nonce` and
  `omniauth.pkce.verifier`.

`omniauth-provider-shared-setup` (RFC 0451) shares the local HTTP provider and the `fetch` stub. The callback
story depends on it. That story does not vendor these gems, so this RFC does.

### 5. Every call into the Ruby libraries, and what answers it

"Adapter" means code we write.

| Call                                                                            | Line                       | Answered by                                                                                 |
| ------------------------------------------------------------------------------- | -------------------------- | ------------------------------------------------------------------------------------------- |
| `OpenIDConnect::Client.new(client_options)`                                     | `:109`                     | Adapter                                                                                     |
| `client.redirect_uri=`, `authorization_code=`                                   | `:141`, `:145`, `:180`     | Adapter                                                                                     |
| `client.authorization_uri(opts)`                                                | `:208`                     | Adapter. oauth4webapi does not build this URL                                               |
| `client.access_token!(…)`                                                       | `:285`                     | `genericTokenEndpointRequest`, `processGenericTokenEndpointResponse`, client auth functions |
| `access_token.userinfo!`                                                        | `:269`, `:271`             | `userInfoRequest`, `processUserInfoResponse`                                                |
| `access_token.id_token`, `access_token`, `refresh_token`, `expires_in`, `scope` | `:100-104`, `:266`, `:286` | Adapter                                                                                     |
| `Discovery::Provider::Config.discover!(issuer)`                                 | `:113`                     | `discoveryRequest`, `processDiscoveryResponse`, then the adapter's checks                   |
| `config.authorization_endpoint` and the four other endpoints                    | `:256-260`                 | Adapter                                                                                     |
| `config.jwks`                                                                   | `:213`                     | Adapter `fetch`, `JWT::JWK::Set`                                                            |
| `Discovery::Provider.discover!(resource).issuer`                                | `:250`                     | Adapter. oauth4webapi has no WebFinger                                                      |
| `OpenIDConnect.http_client.get(jwks_uri)`                                       | `:238`                     | Adapter `fetch`                                                                             |
| `UserInfo.new(…)`, `#raw_attributes`, the claim readers                         | `:76`, `:81-90`, `:269`    | Adapter                                                                                     |
| `JSON::JWT.decode(token, :skip_verification)`, `#algorithm`, `#header`          | `:300-301`, `:327`         | `@blazetrails/jwt` `EncodedToken`                                                           |
| `decoded.verify!(keyset, [algorithm])`                                          | `:319`                     | `EncodedToken#verifySignature!`, behind the allowlist in § 3                                |
| `IdToken.new(decoded)`, `.decode(token, key)`                                   | `:320`, `:349`             | Adapter                                                                                     |
| `id_token.verify!(issuer:, client_id:, nonce:, audience:)`                      | `:487`                     | Adapter: four checks (`id_token.rb`)                                                        |
| `JSON::JWK.new`, `JSON::JWK::Set.new`, `KidNotFound`                            | `:321`, `:353`, `:421-423` | `JWT::JWK`, `JWT::JWK::Set`; adapter error                                                  |
| `VerificationFailed`, `UnexpectedAlgorithm`, `UnknownAlgorithm`                 | `:358`                     | Adapter errors                                                                              |
| `Rack::OAuth2::Client::Error`, `#response`                                      | `:150-151`                 | Adapter error                                                                               |
| `OpenSSL::X509::Certificate.new(key).public_key`                                | `:416`                     | `@blazetrails/ruby-compat/openssl`                                                          |

### 6. Behaviour differences

"Probe" marks what I ran; the rest comes from reading both sources.

#### 6.1 Where `oauth4webapi` is looser, and how the adapter closes it

| Difference                                                                                                                           | What the adapter does                                              |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| **An ID token in a token response is returned without checking its signature.** Probe: a forged one passes                           | Keeps the raw token for the strategy, which verifies it as in Ruby |
| **A user-info response of type `application/jwt` is returned as claims, unverified** (probe). The Ruby gem cannot read one and fails | Rejects any user-info response that is not JSON                    |
| The discovery issuer is compared after URL normalization. Probe: `https://op.test/` matches `https://op.test`                        | Compares the strings exactly, as `config/response.rb` does         |
| A discovery document missing `jwks_uri` or `authorization_endpoint` is accepted (probe)                                              | Requires the six fields the gem requires, and valid URLs           |

#### 6.2 Where `oauth4webapi` is stricter

| Difference                                                                                                                          | What the adapter does                                                                        |
| ----------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| It checks the ID token's claims itself, with its own errors, refuses HS256 by default, and would refuse the gem's `audience` option | Takes `id_token` out of the body before handing it over. The strategy makes the gem's checks |
| Status 201, `"expires_in": null` and other null members are refused (probe)                                                         | Normalizes both, since the gem accepts them                                                  |
| An error with a `WWW-Authenticate` header hides the body's `error` (probe)                                                          | Reads the body first and raises `Rack::OAuth2::Client::Error` with it                        |
| An `http:` endpoint is refused (probe)                                                                                              | Allows it only where the app chose `http` (below)                                            |
| Redirects are not followed                                                                                                          | Kept. The gem follows them for discovery only; the port raises `DiscoveryFailed`             |
| `sub` is required in user info (probe)                                                                                              | Kept. The specification requires it                                                          |
| `scope` in a token response must be a string (probe)                                                                                | Kept. The specification requires it                                                          |

`mtls`, `mtls_basic` and `saml2_bearer` client authentication are not available: `fetch` sends no client
certificate. They raise. `basic`, `basic_without_www_form_urlencode`, `jwt_bearer` and the body form (any
other value, as in rack-oauth2) work.

**HTTPS.** The strategy copies discovered endpoints into `client_options` (`:256-260`), so the client cannot tell
them from configured ones. The check therefore sits in discovery: a document from an `https` issuer must list only
`https` endpoints, and an issuer found through WebFinger must be `https`. What reaches the client is then either
checked or the app's own choice. Ruby always requests discovery over `https` and has a global switch for plain
`http` (`SWD.url_builder`). The port follows the scheme of the issuer the app configured instead, which is what
local development and the tests need.

**Transport errors.** The strategy rescues `Timeout::Error`, `Errno::ETIMEDOUT` and `SocketError`
(`:152-155`). Since the gem moved to Faraday, which has its own error classes, a real timeout no longer
reaches those branches. The adapter raises `Timeout::Error` and `SocketError`, so `timeout` and
`failed-to-connect` work as the code intends. `packages/oauth2/lib/connection.ts:435-459` already sorts
`fetch` errors this way.

#### 6.3 Security checks: what the gem does, and does not

| Check               | The gem                                                                                                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| State               | Single use, compared exactly. `requireState: false` allows none on either side; `sendState: false` turns the check off                                                   |
| Nonce               | Single use, compared exactly. **If the session has none, the callback's `nonce` parameter is used instead** (`:483`), and a test requires it                             |
| PKCE                | Off by default. The verifier is single use. A `code_verifier` parameter wins over the session's (`:283`)                                                                 |
| Issuer              | Compared exactly, in the ID token and in discovery                                                                                                                       |
| Audience            | `aud` must include the client id, or the `audience` option if set                                                                                                        |
| `azp`               | **Not checked**, even with several audiences (run on the gem)                                                                                                            |
| Expiry              | `exp` must be in the future, with no tolerance. `iat` must exist. `nbf` and a future `iat` are **not checked** (run on the gem)                                          |
| Algorithms          | `none` refused. **Any other is accepted unless `clientSigningAlg` is set.** HMAC uses only the client secret and never a public key, so RSA/HMAC confusion does not work |
| Keys                | A `kid` must match. With none, each key is tried. Every callback fetches the key set again, so rotation needs no cache                                                   |
| User info           | Its `sub` is **not compared** with the ID token's. See open question 1                                                                                                   |
| `at_hash`, `c_hash` | **Not checked**                                                                                                                                                          |
| Response types      | `code` and `id_token`. In the `code` flow an ID token is verified if the provider sends one, and not required                                                            |

The port matches the gem on every row except as open question 1 decides.

### 7. Every option

An unsupported value raises. An option the gem defines and never reads is kept, listed here and in the package
README, because raising would break a configuration that works in Ruby.

| Option                                                                                                | Result                                                                              |
| ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `clientOptions.identifier`, `secret`, `redirectUri`, `scheme`, `host`, `port`, and the five endpoints | Handled by the adapter's client; identifier and endpoints go to oauth4webapi        |
| `clientOptions.audience`                                                                              | Handled by us                                                                       |
| `clientOptions.privateKey` (no default; read by rack-oauth2)                                          | Handled by us: signs the `jwt_bearer` assertion                                     |
| `clientOptions.certificate`                                                                           | **Raises**: used only for mutual TLS                                                |
| `issuer`, `discovery`                                                                                 | Mapped: `discoveryRequest`. A blank issuer uses WebFinger, handled by us            |
| `clientAuthMethod`                                                                                    | Mapped or handled by us. `mtls`, `mtls_basic` and `saml2_bearer` **raise**          |
| `clientSigningAlg`, `jwtSecretBase64`, `clientJwkSigningKey`, `clientX509SigningKey`                  | Handled by us, with `@blazetrails/jwt`                                              |
| `scope`, `sendScopeToTokenEndpoint`                                                                   | Mapped: token request parameters. Handled by us in the authorize URL                |
| `responseType`                                                                                        | Handled by us. Anything but `code` and `id_token` fails, as in the gem              |
| `sendState`, `requireState`, `state`, `sendNonce`                                                     | Handled by the strategy                                                             |
| `responseMode`, `prompt`, `hd`, `acrValues`, `extraAuthorizeParams`, `allowAuthorizeParams`           | Handled by the strategy, in the authorize URL                                       |
| `pkce`, `pkceVerifier`, `pkceOptions`                                                                 | Handled by the strategy. The challenge uses ruby-compat's `Digest`, as the gem does |
| `uidField`, `postLogoutRedirectUri`, `logoutPath`                                                     | Handled by the strategy                                                             |
| `display`, `maxAge`, `uiLocales`, `idTokenHint`                                                       | Defined and never read by the gem. The same here                                    |

`ui_locales`, `claims_locales` and `login_hint` reach the authorize URL from the request's parameters
(`:185-187`), not from options.

### 8. Async

- `config`, `publicKey`, `fetchKey`, `issuer`, `discover`, `accessToken`, `userInfo` and `verifyIdToken` reach the
  network, so they return promises. So do `uid`, `info`, `extra` and `credentials`, which read them; the
  base strategy already awaits those hooks through `authHash` (`packages/omniauth/lib/strategy.ts:315`).
- `authorizeUri` is async because `state` and `pkceVerifier` are user callbacks, which are awaited, and because
  the session may be.
- `config`, `publicKey`, `accessToken` and `userInfo` are memoized in Ruby. The port memoizes the **promise**, so two
  readers share one request, and clears it on failure.
- `decodeIdToken` awaits the key and then verifies synchronously.
- **Every `verifyIdToken` is awaited before the auth hash is built.** An unawaited one would let a forged token
  sign in. `pnpm parity:promises` covers this, and a test asserts it.

### 9. What trails lacks

Nothing blocks this port. I checked for `Timeout`, `SocketError`, `OpenSSL::X509::Certificate`, `Digest::SHA2`,
`SecureRandom`, `CGI.escape`, `URI::DEFAULT_PARSER.make_regexp` and `Hash#to_query`; all exist. The one dependency
is the shared test provider in RFC 0451.

## Non-goals

- **SAML.** It is a separate RFC, `omniauth-saml-via-npm`. The two share no code and can ship in either order.
- **Refreshing or revoking tokens, and dynamic registration.** The strategy calls none of them.
- **`OpenIDConnect.http_config`.** It configures Faraday, which trails does not have. The strategy never calls it.
- **Encrypted ID tokens.** The strategy passes no decryption key, so they fail in Ruby too.
- **Hybrid flows.** The gem does not support them.
- **Back-channel or front-channel logout.** The gem only redirects to `end_session_endpoint`.

## Alternatives considered

- **`jose`.** § 3.
- **`openid-client` 6.9.** It wraps `oauth4webapi` and `jose` and runs the whole callback itself, with its own
  state, nonce and token checks. The strategy could not then make the gem's.
- **No npm package: use the `fetch` connection in `packages/oauth2`.** Possible. After § 6, `oauth4webapi`
  contributes the HTTPS rule, request building, client authentication and response validation. It has no
  dependencies and no advisories, so keeping it costs little, and it is what other JavaScript code uses.
- **Port `openid_connect` and its four dependencies.** About 4,600 lines, mostly for features the strategy never
  calls.

## Rollout

| Phase | Story                                        | Scope                                                         | est-loc | deps                                                                      |
| ----: | -------------------------------------------- | ------------------------------------------------------------- | ------: | ------------------------------------------------------------------------- |
|     1 | `omniauth-openid-connect-package-and-tokens` | Vendoring, package, parity config; ID tokens and key sets     |     850 | —                                                                         |
|     2 | `omniauth-openid-connect-client-adapter`     | Discovery, WebFinger, token and user-info requests, errors    |     930 | `omniauth-openid-connect-package-and-tokens`                              |
|     3 | `omniauth-openid-connect-request-phase`      | Options, authorize URL, state, nonce, PKCE, discovery, logout |     750 | `omniauth-openid-connect-client-adapter`                                  |
|     4 | `omniauth-openid-connect-callback-phase`     | Both callback flows, key selection, auth hash, sign-in tests  |     950 | `omniauth-openid-connect-request-phase`, `omniauth-provider-shared-setup` |

Total: 3,480 lines. Each estimate counts the library and test lines ported, the adapter code, and tests for the
rejected cases. Every story is under the 1,000-line ceiling.

## Verification

- `parity:api` reports 100% of the gem's methods, private ones included.
- `parity:test` matches all 59 of the gem's tests.
- Every row of § 6.1 has a test that rejects the bad response and accepts the good one.
- A test signs in through the mounted middleware against a local provider, once per response type, and another
  shows that a forged ID token never reaches the auth hash.

## Open questions

1. **Should the port compare the user-info `sub` with the ID token's?** The gem does not: it merges the ID token's
   claims over the user info (`:269`), so a mismatched response gives the right `uid` with somebody else's email.
   OpenID Connect Core § 5.3.2 says such a response must not be used. `oauth4webapi` makes this check unless
   told not to.
   (a) Compare them when there is an ID token, and fail on a mismatch.
   (b) Match the gem, and switch the npm check off.
   **Recommendation: (a).** It refuses only responses the specification forbids, no gem test expects otherwise, and
   the alternative is to disable a check we already have. It belongs in the adapter's `userinfo!`, so the strategy
   stays as the gem has it: the access token already holds the ID token, which the strategy has verified by then
   (`:286`). The client-adapter story covers both answers, and
   the callback story is written for (a).

## Changelog

- 2026-12-26: initial RFC.
