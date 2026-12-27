---
title: "CI for the Sidekiq repository, with the same gates as trails"
status: done
updated: 2026-12-27
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-setup
packages: [sidekiq]
deps: [sidekiq-parity-config-hooks-and-lint]
deps-rfc: []
est-loc: 350
priority: null
pr: sidekiq#4
claim: "2026-12-27T17:55:40Z"
assignee: "sidekiq-ci-workflow"
blocked-by: null
closed-reason: null
---

## Context

Trails' CI has a preflight job, lint, typecheck, tests and the `Rails API/Test Comparison` job, which uploads `parity-outputs-<sha>` on each push to `main`. trailmap's stats sync reads that artifact and finds the comparison by job name.

One package needs none of trails' lane planning or sharding.

## Acceptance criteria

- [ ] Every PR and every push to `main` runs typecheck, lint with violation counts, promise counts, Prettier, tests against a real Redis, and the full parity stack through the one command.
- [ ] Preflight checks match trails': merge conflicts, control bytes, `Closes-story` citations, and no Claude attribution in the PR body or commits. These are not parity tooling, so the repository keeps its own copies, as trailmap does with `scripts/ci/gh-api-retry.sh`. Control bytes use the parity command.
- [ ] A push to `main` uploads `parity-outputs-<sha>` with `package-summary.json`. The job is named `Rails API/Test Comparison`.
- [ ] The licence files, the NOTICE and the unported-file list are checked, so a PR cannot drop them.
- [ ] A PR that breaks a parity gate on purpose turns CI red with a file and line. The run is linked in the PR.
