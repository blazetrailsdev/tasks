---
title: "Create @blazetrails/oauth2: parity config, configuration, Error, snaky_hash, FilteredAttributes"
status: in-progress
updated: 2026-12-23
rfc: "0413-omniauth-oauth2-gem-port"
cluster: oa2-setup
packages: ["oauth2"]
deps:
  - oauth2-vendor-sources
deps-rfc: []
est-loc: 900
priority: null
pr: trails#11736
claim: "2026-12-23T00:50:19Z"
assignee: "oauth2-vendor-sources"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 1. `Client`, `AccessToken` and `Authenticator` all include
`FilteredAttributes` (`lib/oauth2/filtered_attributes.rb`, an alias into
`auth-sanitizer`), and `Response#parsed` returns a `SnakyHash::StringKeyed`
(`lib/oauth2/response.rb:125-128`), so both land first.

## Acceptance criteria

- [ ] `packages/oauth2` exists and is enrolled in CI and the parity gates, with
      three sources in `parity.config.ts`.
- [ ] `OAuth2.config`, `OAuth2.configure`, `OAuth2::Error` and `OAuth2::Version`
      are ported.
- [ ] `SnakyHash::StringKeyed` and `SymbolKeyed` are ported on
      `@blazetrails/hashie`'s `Mash`.
- [ ] `FilteredAttributes` hides the client secret and the tokens when an object
      is inspected.
- [ ] Files not ported yet are recorded against the story that ports them.
