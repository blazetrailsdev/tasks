---
title: "Bring omniauth-gitlab's and omniauth-oauth2's version.rb into the parity gates"
status: draft
updated: 2026-12-27
rfc: "0391-omniauth"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

No parity gate reads `VERSION` in `omniauth-gitlab` or `omniauth-oauth2`, so a
gem bump could leave either one stale unnoticed.

- `vendor/omniauth-gitlab/v4.2.0/lib/omniauth-gitlab/version.rb:1-5` defines
  `Omniauth::Gitlab::VERSION` (the gem's own casing, not `OmniAuth::GitLab`).
  The port is `packages/omniauth-gitlab/lib/omniauth-gitlab/version.ts:1`.
- `omniauth-oauth2` keeps its `version.rb` in `lib/omniauth-oauth2/` too.
- `vendor/sources.ts` gives both only `libPath: "lib/omniauth"`, which leaves
  those directories out.

trails#11910 fixed this for `omniauth-github`: `extraLibPaths:
["lib/omniauth-github"]` in `vendor/sources.ts`, and `collapse: ["omniauth",
"omniauth-github"]` in `packages/parity/lib/api-compare/constant-table.ts:85`.

GitLab may need more than a copy of that entry. The constant table's root is
`OmniAuth`, and this gem's module is `Omniauth`. An earlier attempt to export
`Gitlab = { VERSION }` failed the `class-paths` guard.

## Acceptance criteria

- `parity:api` extracts `lib/omniauth-gitlab/version.rb` and
  `lib/omniauth-oauth2/version.rb`.
- The constant table resolves each `VERSION` to the gem's own path,
  `Omniauth::Gitlab::VERSION` for GitLab, with no new exclusion or residue row.
- `pnpm guards` and `pnpm parity:changed` pass.
