---
title: "release:bootstrap: check the release version, not the packument, and re-run the Trusted Publisher step"
status: in-progress
updated: 2026-12-15
rfc: "0378-release-experience"
cluster: null
packages: ["scripts"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11472
claim: "2026-12-15T17:18:39Z"
assignee: "deploy-ringo-release-red-checks"
blocked-by: null
closed-reason: null
---

## Context

`scripts/release/bootstrap-packages.sh` (`pnpm release:bootstrap`, trails#10946, trails#10947) decides a package is "on npm" when `npm view <name> version` succeeds. The first real run (2026-11-30, v0.1.0-alpha0.4 bootstrap) showed two ways that check is wrong:

- **Staged-publish placeholder.** Publishing with passkey 2FA made npm create `@blazetrails/jbuilder@0.0.0-stage` ("Temporary package placeholder for staged publishing") before the real version landed. `npm view` answers that placeholder, so a re-run in that window treats a half-created package as published and skips it.
- **Packument cache lag.** For minutes after `jwt`, `rqrcode-core` and `rqrcode` were published at 0.1.0-alpha0.3, `GET /@blazetrails%2f<pkg>` still answered 404 while `GET /@blazetrails%2f<pkg>/0.1.0-alpha0.3` answered the version. A re-run listed `jwt` as missing and failed with `E403 You cannot publish over the previously published versions`.

A package that published but whose `npm trust github` step failed is also skipped on re-run, so its Trusted Publisher is never added (docs/releasing.md says to add it by hand).

## Acceptance criteria

- "On npm" means the release version (the last tag's) exists: query `https://registry.npmjs.org/<name>/<version>` (cache-busting), not the packument; a `0.0.0-stage`-only package counts as missing.
- A package whose release version already exists is not republished, but its Trusted Publisher step still runs (or is checked with `npm trust list`), so a re-run repairs a half-finished bootstrap.
- `--dry-run` reports both states: missing, and published-without-trusted-publisher where it can tell.
- docs/releasing.md "Adding a package" updated to match.
