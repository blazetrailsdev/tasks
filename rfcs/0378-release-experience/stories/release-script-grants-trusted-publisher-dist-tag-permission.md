---
title: "release: grant the Trusted Publisher dist-tag permission from a script, not 84 settings pages"
status: in-progress
updated: 2026-12-15
rfc: "0378-release-experience"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11472
claim: "2026-12-15T17:18:39Z"
assignee: "deploy-ringo-release-red-checks"
blocked-by: null
closed-reason: null
---

## Context

The release workflow's `latest` job (`.github/workflows/release.yml`, trails#11396) needs "Allow npm dist-tag" on every package's Trusted Publisher. `docs/releasing.md` ("Dist-tags", "Adding a package") and the last lines of `scripts/release/bootstrap-packages.sh` tell the owner to turn it on by hand per package, because `npm trust github` (npm 12.2.3) has only `--allow-publish` and `--allow-stage-publish`. That is 84 settings pages, and one more for each new package.

npm's registry API takes it: `POST /-/package/{pkg}/trust` accepts `manageDistTags` in `permissions` (api-docs.npmjs.com). Found on 2026-12-14 with a throwaway script, against the real registry for `@blazetrails/vite-plugin-trails`:

- A configuration cannot be edited, and a second one that matches the same workflow is refused with E409 "a trusted publisher configuration that a token could also match already exists". So the old one is deleted (`DELETE .../trust/{id}`) and a copy with the extra permission is created.
- A new configuration expires unless it publishes within two days, so an existing package is converted just before a release.
- Every request needs 2FA. npm's page offers "skip for 5 minutes" only when the request carries the `npm-command: trust` header, which `npm-registry-fetch` sends when `npmCommand` is set. One approval from `npm trust list` then covered the script's reads too.
- `npm trust list` prints `permissions: publish, stage publish` when the permission is off.

The script used npm's own `lib/npm.js`, `lib/utils/auth.js` (`otplease`) and `npm-registry-fetch`, wrote each old configuration to a backup file before deleting it, put it back when the create failed, and skipped packages already done.

## Acceptance criteria

- `scripts/release/` has a command that turns the permission on for named packages, or for every public one, and a `--check` mode that changes nothing and names the packages without it.
- A failed create restores the old configuration. A package left with none is recreated by the next run.
- `release:bootstrap` creates a new package's Trusted Publisher with the permission already on, and no longer prints settings links.
- `docs/releasing.md` describes the command in place of the settings page, and the two-day expiry of a converted configuration.
