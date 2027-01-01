---
title: "trailmap installs @blazetrails/trailcrew from a private release tarball"
status: draft
updated: 2027-01-01
rfc: "0488-trailmap-on-sidekiq"
cluster: install
packages: ["sidekiq", "connection-pool", "i18n", "redis-client"]
deps: ["bump-trailmap-to-the-release-with-trails-12023", "sidekiq-releases-an-installable-tarball"]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** trailmap.

## Context

`@blazetrails/trailcrew` is private, and trailmap's CI and image cannot install it. The RFC, "Installing the private package", chooses a tarball on a private GitHub release. Line numbers are trailmap `7980bacc` and sidekiq `212b277`, before the package was renamed.

- Every install runs `pnpm install --frozen-lockfile`: eight steps in `.github/workflows/ci.yml` (31, 48, 92, 281, 334, 394, 531, 673), `scripts/smoke-boot.sh:23` and `Dockerfile:21`. `scripts/start-worktree.sh:143` and `bin/setup:11` run `pnpm install`, and `README.md:160` tells a person to. Line 396 of `ci.yml` installs the tasks repository and does not change.
- `Dockerfile:20` copies only the manifests before installing. The last stage copies all of `/app`, so a token written under `/app` would ship.
- dokku passes `--secret` to `docker build` (`builder-dockerfile/builder-build:213-221`, dokku 0.38.34).
- `scripts/preview.sh:406` pushes the PR's commit, and dokku builds the Dockerfile in it. A fork controls that file.
- Checked with pnpm 10.27: a `file:` tarball with changed bytes fails with `ERR_PNPM_TARBALL_INTEGRITY` and a missing one fails with `ENOENT`. As an optional dependency both exit 0, so it must be a normal dependency.

Only trailmap changes: the twin installs the gem from RubyGems (`twin-bundles-the-sidekiq-gem`).

## Acceptance criteria

- [ ] trailmap is on trails 0.1.0-alpha0.22 or later before this PR starts, and the install reports no unmet peer of `@blazetrails/trailcrew`.
- [ ] `package.json` names `file:vendor/npm/blazetrails-trailcrew-<version>.tgz`, and the peers it lacks (`connection-pool`, `i18n`, `redis-client`) at trailmap's one trails version. The directory is gitignored.
- [ ] `scripts/fetch-sidekiq.sh` downloads the version in `package.json` from the private release. It takes the token from `SIDEKIQ_READ_TOKEN`, then from `gh auth token`. It does nothing when the file is present and prints no token. Without access it exits non-zero and names the variable and the reason a fork's pull request fails.
- [ ] Every CI step that installs trailmap goes through one composite action that runs the script first. `smoke-boot.sh`, `start-worktree.sh` and `bin/setup` run it too, and the README's manual steps name it.
- [ ] The Dockerfile reads the token from `RUN --mount=type=secret`. A check in the `image` job proves that neither `docker history` nor a file in the image contains it.
- [ ] `preview.sh` adds the build secret only for a branch in trailmap itself, and removes it for a fork. A test covers both.
- [ ] A test imports the package and reads its version. No job uses it yet.
- [ ] `docs/deploy.md` says how to create the token, where its copies are, when it expires, how to replace it, and how to bump the package.
- [ ] The PR shows that a fine-grained token with read access to the contents of `blazetrailsdev/sidekiq`, and nothing else, can download the file.

## Notes

The operator creates the token, the Actions secret and the host file before this PR can pass CI.
