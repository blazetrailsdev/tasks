---
title: "preview.sh is fed to bash as a string, so it cannot call a script beside it; vapidKeys is duplicated to cope"
status: draft
updated: 2026-12-04
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Problem

btwhooks runs a preview with `bash -c "$script" preview.sh up <pr> <sha>`: the
script arrives as a string, so `$0` has no directory and
`"$(dirname "$0")/vapid-keys.sh"` does not exist. trailmap#235's first preview
deploy failed on exactly that (`./vapid-keys.sh: No such file or directory`).
The fix there was to copy the generator into `scripts/preview.sh` as a
`vapidKeys` function and hold it equal to `scripts/vapid-keys.sh` with
`test/scripts/vapid-keys.test.ts`. Every future helper `preview.sh` needs has
to be duplicated the same way, and nothing tells an author so until a deploy
fails.

## Acceptance

One of, decided in the PR:

- `preview.sh` can call scripts beside it (btwhooks runs it from a trusted
  checkout's path, keeping a fork's copy off the host), and `vapidKeys` and its
  equality test are deleted; or
- the constraint is stated at the top of `scripts/preview.sh` and in
  `docs/deploy.md`, and a test fails when `preview.sh` references a sibling
  script by path.
