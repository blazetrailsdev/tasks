---
title: "Port OmniAuth::Strategies::GitLab as @blazetrails/omniauth-gitlab"
status: in-progress
updated: 2026-12-26
rfc: "0450-omniauth-gitlab-gem-port"
cluster: gitlab-strategy
packages: ["omniauth-gitlab"]
deps:
  - omniauth-provider-shared-setup
deps-rfc: []
est-loc: 380
priority: null
pr: trails#11908
claim: "2026-12-26T23:59:15Z"
assignee: "omniauth-gitlab-strategy"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design. `lib/omniauth/strategies/gitlab.rb` (37 lines at `v4.2.0`), `version.rb`,
and `spec/omniauth/strategies/gitlab_spec.rb` (80). Four of the seven examples are `its`
blocks from `rspec-its`; check that `parity:test` extracts them.

A server installed under a path (`https://example.com/gitlab/`) depends on how
`Connection#buildUrl` joins a relative path (`packages/oauth2/lib/connection.ts`).
Faraday, which the gem uses, keeps the site's path.

## Acceptance criteria

- [ ] `packages/omniauth-gitlab` exists, is registered everywhere `omniauth-oauth2` is, is
      enrolled in the parity gates, and has a README. Its `vendor/sources.ts` exclusions
      are gone.
- [ ] `provider("gitlab", id, secret)` resolves `GitLab`.
- [ ] **State.** A callback whose `state` is missing or wrong fails with `csrf-detected`,
      and no token request is made.
- [ ] `clientOptions.site` moves the authorize, token and profile requests to a
      self-hosted server, including one installed under a path.
- [ ] `redirectUrl` is sent in both the authorize and the token request.
- [ ] A sign-in passes against the shared local HTTP provider.
- [ ] All 7 examples pass, and both parity reports are at 100%.
