---
rfc: "0000-omniauth-oauth2-gem-port"
title: "@blazetrails/oauth2 and @blazetrails/omniauth-oauth2: port the OAuth 2 client over Node fetch, and the base strategy the provider gems extend"
status: draft
created: 2026-12-22
updated: 2026-12-22
owner: "@deanmarano"
packages:
  - oauth2
  - omniauth-oauth2
clusters:
  - oa2-setup
  - oa2-client
  - oa2-strategy
related-rfcs:
  - "0376-omniauth-gem-port"
  - "0390-hashie"
  - "0391-omniauth"
  - "0273-devise-gem-port"
---

<!-- Unnumbered until merge -->

# RFC — OAuth 2 for OmniAuth: `oauth2` over `fetch`, and `omniauth-oauth2`

## Summary

Port two gems to two published packages:

- `oauth2` 2.1.0 to `@blazetrails/oauth2`, with Node's built-in `fetch` in
  place of Faraday.
- `omniauth-oauth2` 1.10.2 (`OmniAuth::Strategies::OAuth2`) to
  `@blazetrails/omniauth-oauth2`.

`omniauth-oauth2` is the base class of the Google, GitHub and Facebook
strategies. Landing it un-parks `omniauth-facebook-strategy` (RFC 0391), which
Devise's test app needs.

## Motivation

- **trails has no OAuth 2 sign-in.** `packages/omniauth/lib/strategies/` holds
  only `developer.ts`, and `@blazetrails/omniauth-openid` speaks OpenID 1/2,
  which is a different protocol from both OAuth 2 and OpenID Connect.
- **It is the most used OmniAuth addon.** RubyGems all-time downloads on
  2026-12-22: `omniauth-oauth2` 200M, `omniauth-google-oauth2` 132M,
  `omniauth-facebook` 70M, `omniauth-github` 54M. The three provider gems all
  depend on `omniauth-oauth2`.
- **Devise is blocked on it.** `devise-test-app-initializer-omniauth-providers`
  (RFC 0273) waits on `omniauth-facebook-strategy`, which was parked until a
  ruling on these two gems. Merging this RFC is that ruling.
- **Most of the base is in place.** `omniauth-oauth2` 1.10 calls
  `remember_sign_in` and overrides `callback_sign_in_key`; both are ported in
  `packages/omniauth/lib/strategy/sign-ins.ts`. The `uid`, `info`, `credentials`
  and `extra` fetchers are already async
  (`packages/omniauth/lib/strategy/fetchers.ts`), so a provider's
  `access_token.get(...)` can be awaited inside them.

## Design

### 1. Sources and vendoring

The published `oauth2` and `omniauth-oauth2` gems ship no tests, so each source
is vendored from its Git tag.

| Source            | Version  | Library read from the published gem | Port                                  |
| ----------------- | -------- | ----------------------------------- | ------------------------------------- |
| `oauth2`          | `2.1.0`  | 16 files, 2,100 lines with comments | `@blazetrails/oauth2`                 |
| `omniauth-oauth2` | `1.10.2` | 3 files, 265 lines with comments    | `@blazetrails/omniauth-oauth2`        |
| `snaky_hash`      | `~> 2.0` | not measured                        | second source of the `oauth2` package |
| `auth-sanitizer`  | `~> 0.2` | not measured                        | third source of the `oauth2` package  |

`oauth2-vendor-sources` picks the exact `snaky_hash` and `auth-sanitizer`
versions, measures them and the four test suites, and corrects the estimates
below. `snaky_hash` 2.0.9 requires `hashie < 6`, which the vendored hashie 5.2.0
meets (RFC 0376 § 1).

`oauth2`'s other runtime dependencies:

- `faraday`: replaced (§ 2).
- `jwt`: `@blazetrails/jwt`, used by `strategy/assertion.rb`.
- `rack`: `@blazetrails/rack`, for `Rack::Utils.parse_query`.
- `logger`: used for `options[:logger]` and the `OAUTH_DEBUG` output.
- `multi_xml`: open question 2.
- `version_gem`: inlined into `version.ts`, as other packages do.
- `anonymous_loader`: isolates a second copy of a Ruby constant tree. ES modules
  are already isolated, so `AUTH_SANITIZER` is a plain import.

### 2. `fetch` in place of Faraday

Everything Faraday does for the gem sits in `client.rb`, behind `connection`
(`:88-100`): `build_url` for the three endpoint URLs (`:106-125`) and
`run_request` in `execute_request` (`:450-472`). One small connection class,
tagged `@noRailsEquivalent`, provides those two members over `fetch`. The rest of
`Client` is ported as written.

What the connection has to preserve:

- **Redirects.** `Client#request` follows redirects itself (`:150-187`): it counts
  them, turns a 303 into a GET, and refuses a cross-origin hop in
  `sanitize_redirect_options` (`:494-521`). `fetch` is called with
  `redirect: "manual"`, so none of that is bypassed.
- **Errors.** `Faraday::ConnectionFailed` becomes `OAuth2::ConnectionError` and
  `Faraday::TimeoutError` becomes `OAuth2::TimeoutError` (`:462-466`). A rejected
  `fetch` maps to the first and an aborted timeout to the second. The strategy's
  `callback_phase` turns both into `fail!(:timeout)`.
- **Encoding.** The form-encoded body, and `%20` for a space in the query string
  (`:9-12`).
- **Options.** `connection_opts` covers the timeouts and headers the gem's own
  tests set. `connection_build` receives a Faraday builder in Ruby and has no
  Faraday here: open question 1.

`connection=` stays public, so a test or an app can seat its own object.

### 3. Async

`Client#request`, `get_token` and `revoke_token`, and `AccessToken#refresh`,
`revoke`, `request` and the verb methods return promises. `authorize_url`,
`token_url` and `revoke_url` stay synchronous. In the strategy, `callback_phase`,
`fetch_access_token` and `build_access_token` are async.

### 4. What the provider gems reach

These members are public API that other gems call, so they keep their Ruby shape:

- `omniauth-oauth2`: `Client.new`, `client.id`, `client.options`,
  `client.auth_code.authorize_url` and `get_token`, `token.expired?`,
  `token.refresh!`, `OAuth2::Error`, `TimeoutError` and `ConnectionError`.
- `omniauth-github`: `access_token.options[:mode] = :header` and
  `access_token.get("user").parsed`.
- `omniauth-facebook`: `access_token.get("me", options).parsed`, `client.secret`
  and `client.site`.
- `omniauth-google-oauth2`: `AccessToken.from_hash` and `client.request`.

### 5. `OmniAuth::Strategies::OAuth2`

Ported as written from `lib/omniauth/strategies/oauth2.rb`: the options, PKCE,
the state check with `secure_compare`, up to three sign-ins in progress at once
(`MAX_STORED_SIGN_INS`), and `CallbackError`. The `oauth2` camelization is added
at load.

## Non-goals

- **Google, GitHub and the other providers.** Each is its own gem and gets its
  own RFC or story once the base strategy lands.
- **OpenID Connect** (`omniauth_openid_connect`). Discovery and ID token
  validation are a separate job, and npm `openid-client` is the candidate there.
- **OAuth 1** (`omniauth-oauth`).
- **A Faraday port.** Only what `oauth2` calls is replaced.

## Alternatives considered

- **Wrap an npm OAuth 2 client.** `oauth4webapi` is the best candidate (3.8.9,
  no dependencies, 30M downloads a week). Not chosen: it would replace only the
  token request, while `Client`, `AccessToken`, `Response`, `AuthCode` and
  `Error` must exist under their Ruby names for the provider gems (§ 4). This
  differs from RFC 0399, where npm `openid` replaced discovery, associations and
  signature checks. `simple-oauth2`, `client-oauth2`, `oauth` and `arctic` were
  looked at for the same role and have the same limit.
- **Send requests through ruby-compat's `Net::HTTP`.** This is closer to Ruby,
  where Faraday's default adapter is Net::HTTP
  (`packages/ruby-compat/lib/net/http.ts`). `fetch` is preferred because it is
  the platform client and its `Response` already has the status, headers and
  body the port reads. The choice is contained in the connection class (§ 2).
- **One package for both gems.** Not chosen: `omniauth-google-oauth2` depends on
  `oauth2` directly, and the client is useful without OmniAuth.

## Rollout

| Phase | Story                        | Scope                                                                                    | est-loc | deps                         |
| ----: | ---------------------------- | ---------------------------------------------------------------------------------------- | ------: | ---------------------------- |
|     1 | `oauth2-vendor-sources`      | Vendor the four sources; measure the test suites                                         |      80 | —                            |
|     2 | `oauth2-package-setup`       | Package, parity config, config, `Error`, `snaky_hash`, `FilteredAttributes`              |     600 | `oauth2-vendor-sources`      |
|     3 | `oauth2-client-and-response` | Connection over `fetch`, `Client` requests and redirects, `Authenticator`, `Response`    |     700 | `oauth2-package-setup`       |
|     4 | `oauth2-access-token`        | `AccessToken`, `AuthCode`, `Client#get_token` and `revoke_token`                         |     700 | `oauth2-client-and-response` |
|     5 | `omniauth-oauth2-strategy`   | The `omniauth-oauth2` package, strategy and spec                                         |     700 | `oauth2-access-token`        |
|     5 | `oauth2-remaining-grants`    | `Implicit`, `Password`, `ClientCredentials`, `Assertion`, debug logging, parity closeout |     500 | `oauth2-access-token`        |

`omniauth-facebook-strategy` stays in RFC 0391 and now depends on
`omniauth-oauth2-strategy`.

The estimates come from the library line counts. They do not include measured
test sizes; `oauth2-vendor-sources` splits any story its measurement puts over
the ceiling.

## Verification

- `parity:api` reports 100% of the methods of `oauth2` and `omniauth-oauth2`.
- `parity:test` matches every example of both suites, except those that assert on
  Faraday itself, each with a reason.
- A test signs in through `OmniAuth::Strategies::OAuth2` against a local HTTP
  provider, with PKCE on, for a JSON and a form-encoded token response.
- `Devise::OmniAuth::Config#strategy_class` resolves `:facebook` once
  `omniauth-facebook-strategy` lands on top.

## Open questions

1. **`connection_build` and the Faraday block.** Options: (a) the block receives
   the connection object, with `request` and `adapter` accepted and an adapter
   being a `fetch`-shaped function, which is the recommendation because the gem's
   tests stub HTTP through this block; (b) raise if a block is given.
2. **The `:xml` response parser.** `response.rb:175-179` calls `MultiXml`.
   Options: (a) parse with ActiveSupport's `XmlMini` port, which is the
   recommendation if its output matches on the gem's own examples; (b) port
   `multi_xml`. `oauth2-client-and-response` decides after reading those examples.

## Changelog

- 2026-12-22: initial RFC.
