---
title: "Create @blazetrails/omniauth-google-oauth2: options, authorize parameters, uid, info and credentials"
status: in-progress
updated: 2026-12-27
rfc: "0451-omniauth-google-oauth2-gem-port"
cluster: google-strategy
packages: ["omniauth-google-oauth2"]
deps:
  - omniauth-provider-shared-setup
deps-rfc: []
est-loc: 950
priority: null
pr: trails#11938
claim: "2026-12-27T04:34:15Z"
assignee: "omniauth-google-oauth2-strategy"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2 and 4. From `lib/omniauth/strategies/google_oauth2.rb` at `v1.2.3`: the
constants and options (`:14-24`, `:89-99`), `authorize_params` (`:101-113`), `uid`,
`info` and `credentials` (`:115-135`), `raw_info` (`:146-148`), `callback_url`
(`:218-220`), `get_scope` (`:371-376`), `verified_email` (`:378-380`), `prune!` and the
image helpers (`:386-444`), and `token_info` (`:446-457`). The examples are in
`google_oauth2_spec.rb:35-428` and `:621-802`.

The base is `packages/omniauth-oauth2/lib/omniauth/strategies/oauth2.ts`. Its
`authorizeParams` (`:159-181`) stores the sign-in under the state it generated. The gem
then writes `session['omniauth.state']` again (`:111`), so a `state` that came from the
request is matched through the fallback in `storedSignIn` (`oauth2.ts:263-284`).

## Acceptance criteria

- [ ] `packages/omniauth-google-oauth2` exists, is registered everywhere
      `omniauth-oauth2` is, is enrolled in the parity gates, and has a README. Its
      `vendor/sources.ts` exclusions are gone.
- [ ] `provider("google_oauth2", id, secret)` resolves the strategy, and its callback
      path is `/auth/google_oauth2/callback`.
- [ ] A request parameter overrides an authorize option only when the option is in both
      `authorizeOptions` and `overridableAuthorizeOptions`.
- [ ] A callback whose `state` is missing or wrong fails with `csrf-detected`, both for a
      generated state and for one the request supplied.
- [ ] `info.email` is absent when `email_verified` is false, and `info.unverifiedEmail`
      still carries the address.
- [ ] `tokenInfo` keeps one answer per access token.
- [ ] The spec examples in the ranges above are ported and pass.
- [ ] What the two later stories port is recorded against them.
