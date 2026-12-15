---
title: "release-registry-check-fails-on-ignored-build-scripts"
status: in-progress
updated: 2026-12-14
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11447
claim: "2026-12-14T23:45:34Z"
assignee: "release-registry-check-fails-on-ignored-build-scripts"
blocked-by: null
closed-reason: null
---

## Context

The v0.1.0-alpha0.13 release run (actions run 49368353563, 2026-12-14) published every package, then its "Registry check" job failed. `scripts/release/registry-check.sh` installs every public package into one project in its "every package loads, and web-push sends" step:

`public_packages | sed "s/$/@$VERSION/" | xargs pnpm add --config.strict-dep-builds=false`

pnpm printed the added packages and then exited with `ERR_PNPM_IGNORED_BUILDS`: "Ignored build scripts: bcrypt@6.0.0, esbuild@0.28.2", so `xargs` exited 123. The `strict-dep-builds` flag is already passed and did not prevent it; why was not investigated.

Because that job failed, "Point latest at the alpha" was skipped and "Dist-tags agree" was cancelled. After the run, `npm view @blazetrails/trailties dist-tags` still answers `latest: 0.1.0-alpha0.1`, so `npm install @blazetrails/trailties` installs the first alpha. Story `npm-owner-allows-dist-tag-and-deprecates-web-push-alpha0-6` waits on that job running.

## Acceptance criteria

- `scripts/release/registry-check.sh 0.1.0-alpha0.13` passes against the published packages with the pnpm version the release workflow uses, and the smoke step still runs.
- The "Point latest at the alpha" job is reached on the next release.
