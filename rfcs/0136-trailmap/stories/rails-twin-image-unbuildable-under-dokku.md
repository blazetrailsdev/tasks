---
title: "trailmap-rails could not build under dokku for five weeks: ignore file, two missing symlink targets, no CI build"
status: done
updated: 2026-12-04
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trailmap#243
claim: "2026-12-04T23:06:08Z"
assignee: "rails-twin-image-unbuildable-under-dokku"
blocked-by: null
closed-reason: null
---

## Context

From 2026-10-29 (a dokku upgrade) to 2026-12-04, every `trailmap-rails` deploy failed to build, and the twin kept serving its 2026-10-26 image (`GIT_REV=6099b9c`). Found by trailmap#243's release-alert drill. There were three defects, each hidden behind the one before it:

- dokku's builder-dockerfile `post-extract` moves `rails/Dockerfile` to `./Dockerfile`. BuildKit therefore never read `rails/Dockerfile.dockerignore`, and the root `.dockerignore` excluded `rails/`. `COPY rails/ ./` failed with `"/rails": not found`.
- `rails/Dockerfile` did not copy `vendor/ringo/core.wasm`, the target of `rails/vendor/ringo/core.wasm`. `assets:precompile` failed with `Errno::ENOENT`.
- `rails/Dockerfile` did not copy `config/header-sections.json`. The image built and released, then every web container died at boot.

No CI job built the twin image, so none of this was visible short of a deploy.

## Acceptance criteria

- One root `.dockerignore` serves both images. It keeps the Rails generator's secret and local-state excludes under `rails/`.
- `rails/Dockerfile` copies every file that a `rails/` symlink into the trails app points at, and `scripts/check-twin-symlinks.sh` (with `--self-test`) enforces it in CI.
- A CI job (`twin-image`) builds the twin the way dokku does and boots it to `/up` 200.
- `trailmap-rails` deploys from main again.
