---
title: "init keeps the schema level for a structure.sql app and names what no level claims"
status: in-progress
updated: 2026-12-30
rfc: "0478-app-parity-on-large-apps"
cluster: extraction
packages: [app-parity]
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: trails#12080
claim: "2026-12-30T18:29:38Z"
assignee: "app-parity-counts-duplicate-example-titles"
blocked-by: null
closed-reason: null
---

## Context

`detectLayout` (`packages/app-parity/lib/init.ts:20`) leaves `schema` out for an app with
`db/structure.sql`, so its migrations are all excluded. With `schema` listed they count:
the README says "its migrations count".

`app-parity-init-keeps-schema-for-structure-sql` (RFC 0263) asked for this and was closed
as `FALSIFIED`, since the criteria of `app-parity-init` had the level off. That was before
the level counted migrations. The premise no longer holds, and this story replaces the
closed one.

The user reads `disabled (0263 surfaces)`: `resolveLevels`
(`packages/app-parity/lib/levels.ts:245`) puts an RFC number into the output.

`init` also knows nothing of `engines/*` or `packs/*`, and does not mention the `app/`
directories that fall into `other`, such as `app/workers`, which belongs in `jobs`.

## Acceptance criteria

- [ ] `init` lists `schema` when the app has `db/structure.sql` or `db/migrate`, and its
      note says that the dump itself is not compared yet and the migrations are.
- [ ] The reason of a level that `surfaces` leaves out reads `not in surfaces`. No RFC
      number is in the output of the package.
- [ ] `init` writes `levels.*.paths` for engines and packs that have an `app/`, and puts
      `app/workers` and `app/sidekiq` into `jobs`.
- [ ] It prints the `app/` directories that will count as `other`.
- [ ] `init.test.ts` covers each case, and an app with none of them gets the config it
      gets today.
