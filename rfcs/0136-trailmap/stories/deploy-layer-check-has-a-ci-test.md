---
title: "deploy.sh's runsLayersOf has a CI test: a FROM wrapper passes, a git build of the same sha fails"
status: in-progress
updated: 2026-11-29
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trailmap#219
claim: "2026-11-29T03:28:25Z"
assignee: "activestorage-root-import-before-engine-memoizes-unprefixed-blob-table"
blocked-by: null
closed-reason: null
---

## Context

trailmap#216 replaced the `DEPLOYED_IMAGE` marker in `scripts/deploy.sh` with `runsLayersOf` (`scripts/deploy.sh:66-73`). That check asks whether the running web container's image carries every layer of `<image>:<sha>` as a prefix. It runs only on the box during a deploy, and nothing in CI exercises it.

## Acceptance criteria

- A CI shell step builds a base image and a `FROM base` wrapper, plus an unrelated build of the same Dockerfile. It asserts that `runsLayersOf` accepts the wrapper and refuses the unrelated build.
- The function moves to a sourceable file (or `deploy.sh` gains a guard) so the step can call it without running a deploy.
