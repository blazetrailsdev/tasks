---
rfc: "0000-omniauth-auth0-gem-port"
title: "@blazetrails/omniauth-auth0: port the Auth0 sign-in strategy, its ID token validator and private key client authentication"
status: draft
created: 2026-12-26
updated: 2026-12-26
owner: "@deanmarano"
packages:
  - omniauth-auth0
  - ruby-compat
clusters:
  - auth0-groundwork
  - auth0-strategy
related-rfcs:
  - "0413-omniauth-oauth2-gem-port"
  - "0376-omniauth-gem-port"
  - "0391-omniauth"
  - "0268-jwt-full-parity"
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — Sign in with Auth0: `omniauth-auth0`

## Summary

Port `omniauth-auth0` 3.2.0 to a new package, `@blazetrails/omniauth-auth0`:
`OmniAuth::Strategies::Auth0`, `OmniAuth::Auth0::JWTValidator`, `JWTToken`, `Telemetry`
and `TokenValidationError`.

It is the largest of the six provider gems, because it has its own ID token validator.

## Motivation

- **trails has no Auth0 sign-in.** RubyGems counted 48M downloads on 2026-12-26.
- **The validator is security code.** It checks an ID token's signature and nine of its
  claims, and most of the gem's tests are about it. An app should not have to rewrite it.

## Design

### 1. Source

| Item            | Value                                                                                     |
| --------------- | ----------------------------------------------------------------------------------------- |
| Repository, tag | `auth0/omniauth-auth0`, `v3.2.0`                                                          |
| Commit          | `79af6b2608f6e3cf4912e3c74b2cd6149541aee8`                                                |
| Licence         | MIT, in `LICENSE`                                                                         |
| Library         | 592 lines, 426 of code. `jwt_validator.rb` is 294, `strategies/auth0.rb` is 207           |
| Specs           | 1,661 lines, 1,431 of code, 93 `it` blocks, some in shared groups that run more than once |
| Published gem   | Ships its specs. Only `Gemfile.lock` differs from the tag                                 |
| Runtime deps    | `jwt ~> 2`, `omniauth ~> 2`, `omniauth-oauth2 ~> 1`                                       |

**`jwt` is a major version ahead in trails.** The gem asks for `~> 2`; `@blazetrails/jwt`
is 3.3.1, and trails keeps one version of a gem. The gem calls only `JWT.encode` and
`JWT.decode` with a key and an algorithm, which 3.x still has. One difference to watch is
that ruby-jwt 3 decodes base64url strictly. An example that fails for a 3.x reason is
recorded with that reason.

### 2. What it adds to the base strategy

- **Client (`strategies/auth0.rb:29-37`).** The four endpoints come from the `domain`
  option, which may or may not have a scheme.
- **Request phase (`:90-122`).** A missing client id, secret, domain or signing key fails
  before the redirect. Eight parameters may come from the request, among them
  `connection`, `organization` and `invitation`. A nonce is generated, and the parameters
  are kept in the session for the callback.
- **ID token checks (`:44-69`, `:124-128`).** The `credentials` block hands the ID token
  and the stored parameters to `JWTValidator#verify`. A failure becomes
  `token_validation_error`.
- **`JWTValidator` (`auth0/jwt_validator.rb`).** RS256 with a key from the domain's
  `.well-known/jwks.json`, or HS256 with the client secret, chosen from the token's header
  (`:123-131`). It then checks `iss`, `sub`, `aud`, `exp`, `iat`, `nonce`, `azp`,
  `auth_time` against `max_age`, and `org_id` or `org_name` (`:174-291`), each with its
  own messages.
- **Profile (`:158-170`).** From the ID token when there is one, otherwise from
  `/userinfo`.
- **Private key authentication (`:107-111`, `:132-155`, `auth0/jwt_token.rb`).** With
  `client_assertion_signing_key`, a signed 60-second token replaces the client secret.
- **Telemetry (`auth0/telemetry.rb`).** The token request carries an `Auth0-Client`
  header with the gem's name and version, the Ruby version, and the Rails version when
  the `rails` gem is loaded.

### 3. What trails is missing

- **`Net::HTTP.get`.** The validator fetches the key set with it
  (`jwt_validator.rb:145-148`). `packages/ruby-compat/lib/net/http.ts` has the instance
  method but none of the class methods `start`, `get` and `get_response`. Story:
  `ruby-compat-net-http-class-get`.
- **`Gem.loaded_specs`.** Used only by the telemetry. RubyGems is not ported
  ([docs/porting/out-of-scope.md](https://github.com/blazetrailsdev/trails/blob/main/docs/porting/out-of-scope.md)).
  See open question 1.

The X.509, RSA and HMAC code the validator needs is in ruby-compat.

### 4. Async

The key set is fetched before `JWT.decode` is called, so this gem does not need the async
key set loader the Google RFC adds. `verify`, `decode`, `verifySignature`, `jwksKey` and
the strategy's `rawInfo` return promises. `client` stays synchronous, as the base has it.

### 5. Package

The layout and naming rules are in the `omniauth-google-oauth2-gem-port` RFC, § Design 4.
There is no `unportedFiles` row.

## Non-goals

- **The Auth0 Management API** (the `auth0` gem).
- **Logout.** The gem leaves it to the app.
- **`examples/`.** A Sinatra demo.

## Alternatives considered

- **Use `JWT::Claims` in place of the gem's validator.** Not chosen: the messages, the
  `azp`, `auth_time` and organization rules, and the public `JWTValidator` class are the
  gem's own, and its specs assert on them.
- **`fetch` for the key set.** Not chosen: ruby-compat has `Net::HTTP`, the gem calls it,
  and the class methods are small.

## Rollout

| Phase | Story                            | Scope                                                    | est-loc | deps                                                               |
| ----: | -------------------------------- | -------------------------------------------------------- | ------: | ------------------------------------------------------------------ |
|     1 | `ruby-compat-net-http-class-get` | `Net::HTTP.start`, `get` and `get_response`              |     200 | —                                                                  |
|     1 | `omniauth-auth0-package-setup`   | Package, client assertion, telemetry, ID token signature |     650 | `omniauth-provider-shared-setup`, `ruby-compat-net-http-class-get` |
|     2 | `omniauth-auth0-jwt-validator`   | `JWTValidator#verify` and its nine claim checks          |     700 | `omniauth-auth0-package-setup`                                     |
|     3 | `omniauth-auth0-strategy`        | The strategy, its spec, and sign-in tests                |     900 | `omniauth-auth0-jwt-validator`                                     |

Total: 2,450 lines. `omniauth-provider-shared-setup` is in the
`omniauth-google-oauth2-gem-port` RFC.

## Verification

- `parity:api` reports 100% of the gem's methods, and `parity:test` matches all of its
  examples.
- Sign-in tests go through the mounted middleware, request phase and callback both. They
  show that a token with a wrong issuer, audience, expiry, nonce or organization fails the
  sign-in.

## Open questions

1. **What does the telemetry header report from a trails app?** The gem's spec requires
   `env.ruby` to equal `RUBY_VERSION`, which ruby-compat defines as the constant `3.3.11`
   (`packages/ruby-compat/lib/ruby-platform.ts:54`). The Rails version comes from
   `Gem.loaded_specs`, which trails does not have. Options:
   (a) send `ruby` as the spec requires and leave `rails` out, as the gem does when Rails
   is not loaded;
   (b) send `rails` too, from `RAILS_VERSION` in `packages/trailties/lib/gem-version.ts`,
   which makes the package depend on trailties;
   (c) send no telemetry.
   **Recommendation: (a).** It matches the gem's spec and adds no dependency. The missing
   arm gets a `PERMANENT` receipt, since RubyGems is out of scope.

## Changelog

- 2026-12-26: initial RFC.
