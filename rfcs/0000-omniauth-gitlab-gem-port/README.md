---
rfc: "0000-omniauth-gitlab-gem-port"
title: "@blazetrails/omniauth-gitlab: port the GitLab sign-in strategy, for gitlab.com and self-hosted servers"
status: draft
created: 2026-12-26
updated: 2026-12-26
owner: "@deanmarano"
packages:
  - omniauth-gitlab
clusters:
  - gitlab-strategy
related-rfcs:
  - "0413-omniauth-oauth2-gem-port"
  - "0376-omniauth-gem-port"
  - "0391-omniauth"
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — Sign in with GitLab: `omniauth-gitlab`

## Summary

Port `omniauth-gitlab` 4.2.0 (`OmniAuth::Strategies::GitLab`) to a new package,
`@blazetrails/omniauth-gitlab`. The library is 44 lines, so this is one story.

## Motivation

- **trails has no GitLab sign-in.** RubyGems counted 17M downloads on 2026-12-26.
- **Many GitLab servers are self-hosted**, so the site has to be an option, and
  `redirect_url` has to work behind a proxy.

## Design

### 1. Source

| Item            | Value                                                                       |
| --------------- | --------------------------------------------------------------------------- |
| Repository, tag | `linchus/omniauth-gitlab`, `v4.2.0`                                         |
| Commit          | `413c9f5109379479d3fd781e21641cfe50223954`                                  |
| Licence         | MIT, in `LICENSE.txt`. The gemspec names no licence, so RubyGems shows none |
| Library         | 44 lines, 35 of code. `strategies/gitlab.rb` is 37                          |
| Specs           | 88 lines, 73 of code, 7 examples, 4 of them `its` blocks                    |
| Published gem   | Ships no specs, so the source comes from the tag                            |
| Runtime deps    | `omniauth ~> 2.0`, `omniauth-oauth2 ~> 1.9`                                 |

### 2. What it adds to the base strategy

Line numbers are in `lib/omniauth/strategies/gitlab.rb` at the tag.

- **Site (`:7`).** `https://gitlab.com`, or a self-hosted server through
  `client_options.site`. The authorize and token paths are the `oauth2` defaults.
- **Profile (`:11-28`).** From `api/v4/user`. The path is relative, so it is resolved
  against the site.
- **`redirect_url` (`:9`, `:30-32`).** Replaces the computed callback URL.
- **Name (`:37`).** `gitlab` is registered to camelize as `GitLab`.

### 3. Package

The layout and naming rules are in the `omniauth-google-oauth2-gem-port` RFC, § Design 4.
Nothing in trails is missing for this port, and there is no `unportedFiles` row.

## Non-goals

- **OpenID Connect against GitLab.** The gem uses plain OAuth 2.
- **Group or project access checks.** The gem has none.

## Alternatives considered

- **One package with GitHub.** Not chosen: they are two gems with their own versions, and
  they share no code.

## Rollout

| Phase | Story                      | Scope                          | est-loc | deps                             |
| ----: | -------------------------- | ------------------------------ | ------: | -------------------------------- |
|     1 | `omniauth-gitlab-strategy` | The package, whole, with specs |     380 | `omniauth-provider-shared-setup` |

`omniauth-provider-shared-setup` is in the `omniauth-google-oauth2-gem-port` RFC.

## Verification

- `parity:api` reports 100% of the gem's methods, and `parity:test` matches all 7
  examples.
- A sign-in passes against a local HTTP provider used as a self-hosted server.

## Open questions

None. The gem's source settles each point above.

## Changelog

- 2026-12-26: initial RFC.
