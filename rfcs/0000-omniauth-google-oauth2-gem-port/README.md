---
rfc: "0000-omniauth-google-oauth2-gem-port"
title: "@blazetrails/omniauth-google-oauth2: port the Google sign-in strategy, and the shared groundwork for the OmniAuth provider gems"
status: draft
created: 2026-12-26
updated: 2026-12-26
owner: "@deanmarano"
packages:
  - omniauth-google-oauth2
  - omniauth-oauth2
  - jwt
clusters:
  - google-groundwork
  - google-strategy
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

# RFC — Sign in with Google: `omniauth-google-oauth2`

## Summary

Port `omniauth-google-oauth2` 1.2.3 (`OmniAuth::Strategies::GoogleOauth2`) to a
new package, `@blazetrails/omniauth-google-oauth2`, on top of
`@blazetrails/omniauth-oauth2`.

This is the first of six provider RFCs filed together, in priority order: Google,
Facebook, GitHub, Auth0, GitLab, Entra ID. It also holds the one story all six
need, `omniauth-provider-shared-setup`.

## Motivation

- **trails has the base strategy but no provider.** RFC 0413 landed
  `packages/omniauth-oauth2/lib/omniauth/strategies/oauth2.ts` and left each
  provider to its own RFC. An app must write its own Google strategy today.
- **It is the most used provider gem.** RubyGems counted 132M downloads on
  2026-12-26.
- **A hand-written strategy would miss the hard part.** Version 1.2.3 is a security
  release: it checks the signature, audience, issuer, expiry and subject of an ID
  token that the caller supplies.

## Design

### 1. Source

| Item            | Value                                                                             |
| --------------- | --------------------------------------------------------------------------------- |
| Repository, tag | `zquestz/omniauth-google-oauth2`, `v1.2.3`                                        |
| Commit          | `c2fa91f53806725f3afd459b6e58e3020f1e3a0a`                                        |
| Licence         | MIT. The text is in `README.md`; there is no licence file                         |
| Library         | 493 lines, 317 of code. `strategies/google_oauth2.rb` is 480                      |
| Specs           | 1,586 lines, 1,265 of code, 165 `it` blocks, some of them inside loops            |
| Published gem   | Ships its specs. Its files match the tag                                          |
| Runtime deps    | `jwt >= 2.9.2, < 4`, `oauth2 ~> 2.0`, `omniauth ~> 2.0`, `omniauth-oauth2 ~> 1.8` |

The versions in trails (`jwt` 3.3.1, `oauth2` 2.1.0, `omniauth` 2.4.2,
`omniauth-oauth2` 1.10.2) meet all four.

### 2. What it adds to the base strategy

Line numbers are in `lib/omniauth/strategies/google_oauth2.rb` at the tag.

- **Authorize parameters (`:101-113`).** A request parameter may override any option
  that is in both `authorize_options` and `overridable_authorize_options`. Short
  scopes gain the `https://www.googleapis.com/auth/` prefix (`:371-376`),
  `access_type` defaults to `offline`, and `openid_realm` is sent as `openid.realm`.
- **Four ways into a callback (`:222-254`).** A `code` from the browser, a `code` from
  an AJAX request (`redirect_uri` becomes `postmessage`), an `access_token` parameter,
  or either one in a JSON body.
- **A caller's access token (`:459-464`).** It is accepted only if Google's `tokeninfo`
  names a trusted client as its `aud`.
- **A caller's ID token (`:267-333`).** RS256 only, against Google's published keys,
  with `iss`, `aud`, `exp`, `nbf` and the required claims checked, and it must describe
  the same user as the access token. Any failure drops the token and logs one line.
- **The key set cache (`:39-86`).** One set for the class and its subclasses, fetched
  under a mutex, kept for an hour, with a 60-second back-off.
- **An ID token from the token endpoint (`:182-206`).** Decoded without a signature
  check, because it came over TLS from Google; its claims are still verified.
- **Hosted domain (`:466-477`).** `hd` may be a string, an array, a proc or `*`. A
  mismatch raises `CallbackError(:invalid_hd)`.
- **Auth hash.** `info.email` is set only when Google says it is verified (`:378-380`).
  `credentials.scope` comes from `tokeninfo` (`:132-135`). The picture URL is resized
  from `image_size` and `image_aspect_ratio` (`:393-444`).

### 3. Shared groundwork

`omniauth-provider-shared-setup` does what all six RFCs would otherwise repeat:

- It vendors the six gems, each pinned to the commit its RFC names. Entries whose
  package does not exist yet have `compareApi` and `compareTests` off, as RFC 0413's
  vendor story did.
- It moves the local HTTP provider in
  `packages/omniauth-oauth2/test/omniauth/strategies/oauth2.trails.test.ts` to
  `packages/omniauth-oauth2/test/support/`, so each provider package can import it for
  its own sign-in test. `packages/devise/test` imports ActiveRecord's test support the
  same way.

Creating a package is not shared. Each strategy story makes its own, because the
registration lists are checked against packages that exist.

`oauth2-client-reads-hash-and-mash-options` (RFC 0414) is still open and does not block any
of the six. The base strategy's `client` already passes `OAuth2::Client` a plain object
(`packages/omniauth-oauth2/lib/omniauth/strategies/oauth2.ts:140-146`), and token
parameters may be a `Mash` today.

### 4. Package layout

These rules hold for all six provider packages. They copy
`packages/omniauth-oauth2`:

- One package per gem, named after it, with `lib/<gem>.ts` as the entry and
  `lib/omniauth/strategies/<strategy>.ts` for the strategy. Google's is
  `google-oauth2.ts`.
- `parity.config.ts` has one source and one unit: `tsRoot` is `lib/omniauth`,
  `privates: true`, `extraSurface: "rowless"`, `classPathSeats: true`, and the same
  `exempt` entries as `omniauth-oauth2`. No `unportedFiles` row is planned.
- `package.json` carries the `mirrors` entry; `NOTICE` carries the gem's licence.
- The strategy class extends the base `OAuth2` class and is seated on
  `OmniAuth.Strategies`, so `provider("google_oauth2", …)` and
  `Devise::OmniAuth::Config#strategyClass` find it by name.
- **Provider names keep the gem's spelling**, `google_oauth2` and `entra_id`. The name
  is part of the callback URL registered with the provider, and
  `OmniAuth.Utils.camelize` splits on `_` only
  (`packages/omniauth/lib/omniauth.ts:361-373`), so `google-oauth2` would not resolve.
- **Keys.** Options and the keys of `info`, `credentials` and `extra` are camelCase, as
  the base strategy's `refreshToken` and `expiresAt` are. Names that go over the wire
  (authorize parameters, claims, the contents of `rawInfo`) stay as the provider spells
  them. Failure keys are kebab-case, as the base's `csrf-detected` is.

### 5. Async

`rawInfo`, `verifyHd`, `verifyToken`, `tokenInfo`, `getAccessToken`,
`verifiedIdToken`, `isSameUser` and `cachedJwks` reach the network, so they return
promises. ruby-compat's `Mutex#synchronize` already holds its lock until an async block
settles (`packages/ruby-compat/lib/mutex.ts:187-195`), which is what the key cache needs.

The one thing in the way is `JWT.decode`. The gem passes a `jwks:` lambda that fetches.
trails' `KeyFinder` calls the loader and gives the result straight to `JWK::Set.new`
(`packages/jwt/lib/jwk/key-finder.ts:68-75`). Checked on main: an async loader raises
`ArgumentError: Can only create new JWKS from Hash, Array and JWK`. In this strategy the
error would be rescued, so every caller-supplied ID token would be dropped.
`jwt-decode-awaits-an-async-jwks-loader` fixes that; see open question 1.

## Non-goals

- **One Tap and the Google Identity Services script.** The gem has neither.
- **Refreshing tokens for later API calls.** The gem returns the refresh token and stops.
- **OpenID Connect discovery.** The gem hardcodes Google's endpoints.

## Alternatives considered

- **One generic OpenID Connect strategy for all providers.** Not chosen: the port is
  held to each gem's names, options and auth hash, and GitHub and Facebook do not use
  OpenID Connect.
- **`google-auth-library` for ID tokens.** Not chosen: `@blazetrails/jwt` already
  verifies RS256 against a key set, and the subject and `at_hash` checks would still be
  ported.
- **One package for all six providers.** Not chosen: an app installs the one it uses,
  and each gem has its own version.

## Rollout

| Phase | Story                                     | Scope                                                                | est-loc | deps                                                                        |
| ----: | ----------------------------------------- | -------------------------------------------------------------------- | ------: | --------------------------------------------------------------------------- |
|     1 | `omniauth-provider-shared-setup`          | Vendor the six gems; share the test provider                         |     250 | —                                                                           |
|     1 | `jwt-decode-awaits-an-async-jwks-loader`  | `JWT.decode` accepts a `jwks` loader that fetches                    |     350 | —                                                                           |
|     2 | `omniauth-google-oauth2-strategy`         | Package, options, authorize parameters, `uid`, `info`, `credentials` |     950 | `omniauth-provider-shared-setup`                                            |
|     3 | `omniauth-google-oauth2-callback`         | The four callback routes, `verify_token`, `hd`, `extra`              |     700 | `omniauth-google-oauth2-strategy`                                           |
|     4 | `omniauth-google-oauth2-caller-id-tokens` | The caller's ID token and the key set cache                          |     550 | `omniauth-google-oauth2-callback`, `jwt-decode-awaits-an-async-jwks-loader` |

Total: 2,800 lines. In all six RFCs an estimate counts the gem's library and spec code
lines that the story ports, plus about 200 lines to register a new package and an allowance
for sign-in tests. Every story is under the 1,000-line ceiling.

## Verification

- `parity:api` reports 100% of the gem's methods, private ones included, with no
  `unportedFiles` row.
- `parity:test` matches all of the gem's examples.
- A test signs in through the mounted middleware against a local HTTP provider, and
  another shows that a forged ID token never reaches the auth hash.

## Open questions

1. **How does `JWT.decode` take a key set that has to be fetched?** `JWT.decode` is
   synchronous, and `Decode#findKey` already refuses a promise from a key finder
   (`packages/jwt/lib/decode.ts:130-141`). Options:
   (a) `JWT.decode` returns a promise when, and only when, the `jwks` loader does.
   Overloads keep the synchronous type for everyone else. `SQLite3::Statement.new` has
   this shape already ([docs/porting/promises.md](https://github.com/blazetrailsdev/trails/blob/main/docs/porting/promises.md)).
   (b) `JWT.decode` stays synchronous. The strategy fetches the keys first and decodes
   again after a forced fetch when the `kid` is unknown.
   **Recommendation: (a).** The strategy then reads as the gem does, and any other user
   of a remote key set gets it too. (b) adds a retry that Ruby does not have to the most
   security-sensitive method in the gem. If the operator picks (b),
   `jwt-decode-awaits-an-async-jwks-loader` is closed, and
   `omniauth-google-oauth2-caller-id-tokens` takes on the retry and its tests.

## Changelog

- 2026-12-26: initial RFC.
