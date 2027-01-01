---
title: "A version tag publishes an installable tarball on a private release"
status: draft
updated: 2027-01-01
rfc: "0444-sidekiq"
cluster: null
packages: ["sidekiq"]
deps: ["sidekiq-package-is-renamed-trailcrew"]
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** sidekiq.

## Context

trailmap will install the port before it is on npm (the `trailmap-on-sidekiq` RFC, "Installing the private package"). The repository has no release and no tag today. Line numbers are `212b277`.

`pnpm pack` in a clean clone makes a 396 KB tarball with `dist`, `bin`, `web` and the licence texts. It was installed in a scratch app with pnpm 10 beside `@blazetrails/*` 0.1.0-alpha0.22 and loaded on Node 26. `"private": true` (`package.json:4`) blocks a registry publish but not `pnpm pack`. The build runs from `prepack` (`package.json:54`).

This does not publish to npm. `sidekiq-publish-to-npm` does that. The package is renamed `@blazetrails/trailcrew` first, so the first release has the new name.

## Acceptance criteria

- [ ] Pushing a tag `v<version>` that matches `package.json` runs the tests, packs, and attaches the tarball to a GitHub release of that name. A tag that does not match fails.
- [ ] Before attaching it, the workflow installs the tarball in an empty app at the lowest trails version the peer range allows, and runs one job against Redis.
- [ ] The tarball contains `COPYING`, `COPYING.LESSER`, `LICENSE.txt` and `NOTICE`.
- [ ] A released file is never replaced. A fix gets a new version.
- [ ] `"private": true` stays.
- [ ] The README says how to cut a release, and the first one exists.
