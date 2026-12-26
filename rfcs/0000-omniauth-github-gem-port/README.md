---
rfc: "0000-omniauth-github-gem-port"
title: "@blazetrails/omniauth-github: port the GitHub sign-in strategy, with verified email lookup and Enterprise hosts"
status: draft
created: 2026-12-26
updated: 2026-12-26
owner: "@deanmarano"
packages:
  - omniauth-github
clusters:
  - github-strategy
related-rfcs:
  - "0413-omniauth-oauth2-gem-port"
  - "0376-omniauth-gem-port"
  - "0391-omniauth"
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — Sign in with GitHub: `omniauth-github`

## Summary

Port `omniauth-github` 2.0.1 (`OmniAuth::Strategies::GitHub`) to a new package,
`@blazetrails/omniauth-github`. The library is 91 lines, so this is one story.

## Motivation

- **GitHub is the usual sign-in for developer tools**, and trails has no strategy for it.
  RubyGems counted 54M downloads on 2026-12-26.
- **The email lookup is easy to get wrong.** The profile's `email` is a public address
  that may be missing. The gem reads the primary, verified address from a second endpoint.

## Design

### 1. Source

| Item            | Value                                              |
| --------------- | -------------------------------------------------- |
| Repository, tag | `omniauth/omniauth-github`, `v2.0.1`               |
| Commit          | `0ac46b59ccdabd4cbe5be4a665df269355081915`         |
| Licence         | MIT, in `LICENSE.txt`                              |
| Library         | 91 lines, 76 of code. `strategies/github.rb` is 84 |
| Specs           | 199 lines, 167 of code, 23 examples                |
| Published gem   | Ships its specs. Its files match the tag           |
| Runtime deps    | `omniauth ~> 2.0`, `omniauth-oauth2 ~> 1.8`        |

### 2. What it adds to the base strategy

Line numbers are in `lib/omniauth/strategies/github.rb` at the tag.

- **Endpoints (`:6-10`).** An Enterprise host is set by overriding all three
  `client_options`.
- **Email (`:50-75`).** With `user` or `user:email` in the `scope` option, `email` is the
  address that is both primary and verified in `user/emails`, or `nil` if there is none.
  Without that scope it is the profile's `email`, and `user/emails` is not requested.
- **Request parameters (`:16-24`).** `scope` and `client_options` may come from the
  request.
- **Auth hash (`:26-43`).** `uid` is the numeric id as a string. `extra` has `raw_info`,
  `all_emails` and the granted `scope`.
- **Callback URL (`:77-79`).** Without the query string.
- **Name (`:84`).** `github` is registered to camelize as `GitHub`.

### 3. Package

The layout and naming rules are in the `omniauth-google-oauth2-gem-port` RFC, § Design 4.
Nothing in trails is missing for this port, and there is no `unportedFiles` row.

## Non-goals

- **GitHub App installation tokens.** The gem signs users in and nothing else.
- **Checking organization membership.** The gem does not.

## Alternatives considered

- **An example in the `omniauth-oauth2` README instead of a package.** Not chosen: an app
  moving from Rails expects the gem's auth hash, and the email rule should have tests.

## Rollout

| Phase | Story                      | Scope                          | est-loc | deps                             |
| ----: | -------------------------- | ------------------------------ | ------: | -------------------------------- |
|     1 | `omniauth-github-strategy` | The package, whole, with specs |     500 | `omniauth-provider-shared-setup` |

`omniauth-provider-shared-setup` is in the `omniauth-google-oauth2-gem-port` RFC.

## Verification

- `parity:api` reports 100% of the gem's methods, and `parity:test` matches all 23
  examples.
- A sign-in passes against a local HTTP provider, with and without an email scope.

## Open questions

None. The gem's source settles each point above.

## Changelog

- 2026-12-26: initial RFC.
