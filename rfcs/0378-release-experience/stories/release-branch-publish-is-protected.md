---
title: "Restrict who can publish an rc from a release/v* branch"
status: done
updated: 2026-12-15
rfc: "0378-release-experience"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trails#11476
claim: "2026-12-15T17:59:42Z"
assignee: "release-branch-publish-is-protected"
blocked-by: null
closed-reason: null
---

## Context

trails#11462 made every push to `release/v*` publish an rc to npm from `.github/workflows/release.yml`'s Publish job (`environment: release`, `id-token: write`). The `release` environment has no deployment-branch rule and no required reviewers (`gh api repos/blazetrailsdev/trails/environments/release` → `deployment_branch_policy: null`, `protection_rules: []`), and each package's npm Trusted Publisher names only the repo and `release.yml`. So anyone with push access can publish an rc. `docs/releasing.md` "Release-candidate snapshots" records the gap.

## Acceptance criteria

- A repository ruleset restricts creating/pushing `release/v*` branches to release maintainers, or the `release` environment gets a deployment-branch policy (tags `v*` + branches `release/v*`) with required reviewers — operator choice.
- `docs/releasing.md` is updated to state the protection instead of advising it.
