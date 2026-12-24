---
title: "Open the version-bump PR on main when a release tags a late package"
status: in-progress
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11820
claim: "2026-12-24T20:14:52Z"
assignee: "ar-shard-queue-refused-leg-takes-static-share"
blocked-by: null
closed-reason: null
---

## Context

trails#11800 let a release tag a commit that holds a package at an older version. This happens when a new package merges while the release PR is open. `.github/workflows/release-tag.yml` ("Tag the version if it has no tag") tags it, and `release.yml`'s pack job runs `scripts/release/apply-tag-version.sh`, which sets every public package to the tag's version before the build. The release is correct, but nothing changes the package on `main`.

So after such a release, `scripts/package-publish-shape.test.ts` ("share one lockstep version") fails on `main`, and on every PR that runs it, until someone merges a PR with `pnpm release:version <version>`. `docs/releasing.md` step 2 asks the operator to open that PR by hand. The reviewer of trails#11800 suggested that the release workflow open it.

Not a Rails deviation: this is repo tooling with no Rails counterpart.

## Acceptance criteria

- When `release-tag.yml` tags a commit in which any public package is not at the release version, a PR is opened that runs `pnpm release:version <version>` on `main`. No PR is opened when all versions match.
- CI runs on that PR. A PR opened with the workflow's own `GITHUB_TOKEN` does not start workflows, so say which token or trigger is used, and get the operator's approval for any new secret or permission.
- Re-running the job does not open a second PR.
- The decision (which packages are behind, and whether to open a PR) is in a script with a test beside `scripts/release-lockstep.test.ts`.
- `docs/releasing.md` step 2 describes the PR instead of asking for it by hand.
