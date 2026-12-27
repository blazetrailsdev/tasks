---
title: "Vendor the six OmniAuth provider gems and share the test provider"
status: in-progress
updated: 2026-12-27
rfc: "0451-omniauth-google-oauth2-gem-port"
cluster: google-groundwork
packages: ["omniauth-oauth2"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11910
claim: "2026-12-27T00:28:13Z"
assignee: "omniauth-provider-shared-setup"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 3. The Google, Facebook, GitHub, Auth0, GitLab and Entra ID RFCs all
depend on this story. `vendor/sources.ts:2027-2036` (`omniauth-oauth2`) is the entry to
copy.

| Source                   | Ref                                        | Commit                                     | `libPath`      | `testPath` |
| ------------------------ | ------------------------------------------ | ------------------------------------------ | -------------- | ---------- |
| `omniauth-google-oauth2` | `v1.2.3`                                   | `c2fa91f53806725f3afd459b6e58e3020f1e3a0a` | `lib/omniauth` | `spec`     |
| `omniauth-facebook`      | `v11.0.0`                                  | `f9559a59d4de771d031e285e491d08a31ed33f07` | `lib/omniauth` | `test`     |
| `omniauth-github`        | `v2.0.1`                                   | `0ac46b59ccdabd4cbe5be4a665df269355081915` | `lib/omniauth` | `spec`     |
| `omniauth-auth0`         | `v3.2.0`                                   | `79af6b2608f6e3cf4912e3c74b2cd6149541aee8` | `lib/omniauth` | `spec`     |
| `omniauth-gitlab`        | `v4.2.0`                                   | `413c9f5109379479d3fd781e21641cfe50223954` | `lib/omniauth` | `spec`     |
| `omniauth-entra-id`      | `ba24e3d40f489a6eee158d91d604949d7e9e3847` | the same                                   | `lib/omniauth` | `spec`     |

Entra ID 3.1.1 was published without a tag; that commit is the merge that released it,
and its `lib/` matches the published gem. `surfguard` is already pinned to a commit
(`vendor/sources.ts:1075`).

The local HTTP provider that signs a user in is inline in
`packages/omniauth-oauth2/test/omniauth/strategies/oauth2.trails.test.ts:45-79`. The
request stub is already shared, in `packages/omniauth-oauth2/test/support/webmock.ts`.

## Acceptance criteria

- [ ] The six sources are in `vendor/sources.ts` and `vendor/sources.lock.json` at the
      commits above, with `compareApi` and `compareTests` off until each package exists.
- [ ] `vendor/README.md` says what the six are for and why Entra ID is pinned to a commit.
- [ ] The local HTTP provider lives in `packages/omniauth-oauth2/test/support/`. It
      serves configurable token and user-info responses and records the requests it gets.
      The existing sign-in tests use it and still pass.
