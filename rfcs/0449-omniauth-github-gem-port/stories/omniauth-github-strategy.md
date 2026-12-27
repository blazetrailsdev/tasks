---
title: "Port OmniAuth::Strategies::GitHub as @blazetrails/omniauth-github"
status: in-progress
updated: 2026-12-27
rfc: "0449-omniauth-github-gem-port"
cluster: github-strategy
packages: ["omniauth-github"]
deps:
  - omniauth-provider-shared-setup
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11910
claim: "2026-12-27T00:28:17Z"
assignee: "omniauth-github-strategy"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design. `lib/omniauth/strategies/github.rb` (84 lines at `v2.0.1`), `version.rb`,
and `spec/omniauth/strategies/github_spec.rb` (183).

The gem sets `access_token.options[:mode] = :header` before each request (`:46`, `:66`);
`AccessToken#options` is writable in trails (`packages/oauth2/lib/access-token.ts:73`).
`raw_info` and `emails` are async, so `email` and `primaryEmail` are too. The base's
`callbackPhase` does the state check
(`packages/omniauth-oauth2/lib/omniauth/strategies/oauth2.ts:193-198`).

## Acceptance criteria

- [ ] `packages/omniauth-github` exists, is registered everywhere `omniauth-oauth2` is, is
      enrolled in the parity gates, and has a README. Its `vendor/sources.ts` exclusions
      are gone.
- [ ] `provider("github", id, secret)` resolves `GitHub`.
- [ ] **State.** A callback whose `state` is missing or wrong fails with `csrf-detected`,
      and no token request is made.
- [ ] **Verified email.** With an email scope, `info.email` is the address that is both
      primary and verified. When there is none it is `null`, and does not fall back to the
      profile's address.
- [ ] Without an email scope, `user/emails` is not requested and `extra.allEmails` is `[]`.
- [ ] The access token goes in the `Authorization` header, never the query string.
- [ ] A sign-in passes against the shared local HTTP provider with all three
      `clientOptions` overridden, as an Enterprise host needs.
- [ ] All 23 examples pass, and both parity reports are at 100%.
