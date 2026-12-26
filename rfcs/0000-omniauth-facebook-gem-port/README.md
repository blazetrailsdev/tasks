---
rfc: "0000-omniauth-facebook-gem-port"
title: "@blazetrails/omniauth-facebook: port the Facebook sign-in strategy and its signed request parser"
status: draft
created: 2026-12-26
updated: 2026-12-26
owner: "@deanmarano"
packages:
  - omniauth-facebook
clusters:
  - facebook-strategy
related-rfcs:
  - "0413-omniauth-oauth2-gem-port"
  - "0376-omniauth-gem-port"
  - "0391-omniauth"
  - "0273-devise-gem-port"
  - "0399-omniauth-openid-via-npm"
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — Sign in with Facebook: `omniauth-facebook`

## Summary

Port `omniauth-facebook` 11.0.0 (`OmniAuth::Strategies::Facebook` and
`OmniAuth::Facebook::SignedRequest`) to a new package,
`@blazetrails/omniauth-facebook`.

This RFC takes over the story `omniauth-facebook-strategy`, which was filed in RFC 0391
before the base strategy existed. The story keeps its id, because
`devise-test-app-initializer-omniauth-providers` (RFC 0273) depends on it.

## Motivation

- **Devise is blocked on it.** Devise's test app requires `omniauth-facebook` and
  configures a `:facebook` provider
  (`vendor/devise/v5.0.4/test/rails_app/config/initializers/devise.rb:3`, `:176`).
  `Devise::OmniAuth::Config#strategyClass` raises `StrategyNotFound` without the strategy
  (`packages/devise/lib/omniauth/config.ts:49-71`). The OpenID half landed in
  RFC 0399.
- **It is widely used.** RubyGems counted 70M downloads on 2026-12-26.

## Design

### 1. Source

| Item            | Value                                                                     |
| --------------- | ------------------------------------------------------------------------- |
| Repository, tag | `simi/omniauth-facebook`, `v11.0.0`                                       |
| Commit          | `f9559a59d4de771d031e285e491d08a31ed33f07`                                |
| Licence         | MIT. The text is in `README.md`; there is no licence file                 |
| Library         | 243 lines, 188 of code                                                    |
| Tests           | 698 lines of Minitest and mocha, 584 of code, 76 tests, plus two fixtures |
| Published gem   | Ships its tests. Only `example/` is left out                              |
| Runtime deps    | `omniauth-oauth2 >= 1.2, < 3`, `bigdecimal`                               |

`bigdecimal` is declared for Ruby 3.4 (`CHANGELOG.md:15`), and nothing in `lib/` or
`test/` uses it. The port does not depend on it.

### 2. What it adds to the base strategy

Line numbers are in `lib/omniauth/strategies/facebook.rb` at the tag.

- **Signed request sign-in (`:70-78`, `:122-154`).** When the callback has no `code`, the
  strategy reads the `fbsr_<client id>` cookie that Facebook's JavaScript SDK sets. The
  cookie is `signature.payload`, signed with HMAC-SHA256 and the app secret
  (`lib/omniauth/facebook/signed_request.rb`). Its `code` is used with the state check off
  and an empty `redirect_uri`, for that one callback.
- **App secret proof (`:62-68`, `:178-180`).** Every profile request carries
  `appsecret_proof`, an HMAC-SHA256 of the access token.
- **Failure keys.** `no_authorization_code` and `unknown_signature_algorithm`.
- **Token options (`:92-94`, `:114-118`).** The access token is sent as `OAuth <token>`.
- **Parameters (`:100-110`).** `display`, `scope`, `auth_type` and `config_id` may come
  from the request. The scope defaults to `email`.
- **Profile.** `info_fields`, `locale`, and a picture URL built from `image_size` and
  `secure_image_url` (`:163-176`). The Graph API version is `v24.0` (`:13`).

### 3. Package

The layout and naming rules are in the `omniauth-google-oauth2-gem-port` RFC, § Design 4.
The tests are in `test/`, not `spec/`. There is no `unportedFiles` row.

`test/support/shared_examples.rb` includes its test modules from a `self.included` hook.
If `parity:test` cannot see those nine tests, that is a fix to the extractor, not a
skipped test.

### 4. Behaviour carried over as it is

Two things a reviewer may ask about are the gem's own and are not changed:

- The cookie sign-in turns the state check off (`:142-143`). The signed cookie takes its
  place, as the comment at `:140-141` explains.
- The signature is compared with `==`, not a constant-time compare
  (`signed_request.rb:43`).

## Non-goals

- **Facebook's JavaScript SDK.** The port reads the cookie the SDK sets.
- **`example/app.rb`.** A Sinatra demo that the published gem leaves out.

## Alternatives considered

- **Leave the story in RFC 0391.** Not chosen: with its own package and two pull
  requests, it has outgrown a backlog entry.
- **Leave out the signed request path.** Not chosen: it is public behaviour,
  documented in the gem's README, with its own class, errors and tests.

## Rollout

| Phase | Story                               | Scope                                                   | est-loc | deps                                                                        |
| ----: | ----------------------------------- | ------------------------------------------------------- | ------: | --------------------------------------------------------------------------- |
|     1 | `omniauth-facebook-signed-request`  | Package, `version.rb`, `SignedRequest` and its fixtures |     300 | `omniauth-provider-shared-setup`                                            |
|     2 | `omniauth-facebook-strategy` (0391) | The strategy and `strategy_test.rb`; unblocks Devise    |     850 | `omniauth-oauth2-callback-phase` (done), `omniauth-facebook-signed-request` |

Total: 1,150 lines. After this RFC has its number, move the second story here with
`tasks rehome omniauth-facebook-strategy --to <this RFC>`. It keeps its id, so the Devise
dependency is unaffected. Set its `cluster` to `facebook-strategy` at the same time.

`devise-test-app-initializer-omniauth-providers` is `blocked` by hand as well as by its
dependency, so it needs `tasks status-set` once the strategy lands.

`omniauth-provider-shared-setup` is in the `omniauth-google-oauth2-gem-port` RFC.

## Verification

- `parity:api` reports 100% of the gem's methods, and `parity:test` matches all 76 tests.
- A sign-in passes against a local HTTP provider, once with a `code` and once with a
  signed cookie.
- `new Devise.OmniAuth.Config("facebook", []).strategyClass()` returns the strategy, and
  `devise-test-app-initializer-omniauth-providers` has no open dependency.

## Open questions

None. The gem's source settles each point above.

## Changelog

- 2026-12-26: initial RFC.
