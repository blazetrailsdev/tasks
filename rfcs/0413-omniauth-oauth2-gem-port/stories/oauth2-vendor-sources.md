---
title: "Vendor oauth2, omniauth-oauth2, snaky_hash and auth-sanitizer"
status: in-progress
updated: 2026-12-23
rfc: "0413-omniauth-oauth2-gem-port"
cluster: oa2-setup
packages: ["oauth2"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11736
claim: "2026-12-23T00:50:19Z"
assignee: "oauth2-vendor-sources"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 1. The published `oauth2` 2.1.0 and `omniauth-oauth2` 1.10.2 gems
ship no tests, so the sources come from their Git tags (`ruby-oauth/oauth2`,
`omniauth/omniauth-oauth2`). `vendor/sources.ts` holds the entries; `omniauth` is
the nearest example.

## Acceptance criteria

- [ ] The four sources are in `vendor/sources.ts`, pinned to a tag, with their
      test trees.
- [ ] `snaky_hash` and `auth-sanitizer` are at versions `oauth2` 2.1.0 accepts,
      and `snaky_hash` accepts the vendored hashie 5.2.0.
- [ ] The RFC's estimates are corrected with the measured test sizes, and any
      story over the ceiling is split.
