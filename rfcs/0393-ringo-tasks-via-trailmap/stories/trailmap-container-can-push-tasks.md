---
title: "trailmap: give the container a push credential for the tasks checkout"
status: in-progress
updated: 2026-12-21
rfc: "0393-ringo-tasks-via-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trailmap#286
claim: "2026-12-21T02:20:49Z"
assignee: "trailmap-container-can-push-tasks"
blocked-by: null
closed-reason: null
---

## Context

trailmap#284 runs the tasks CLI (`new`, `ingest`, `export`) inside the trailmap
container behind `TRAILMAP_TASKS_SYNC=1`. Every one of those verbs pushes the
mounted checkout to `git@github.com:blazetrailsdev/tasks.git`, and `pushMain`
(tasks `src/export.ts:229`) only warns on a failed push. The running
`trailmap.web.1` container has no `ssh` binary and no `~/.ssh` (checked
2026-12-19), and the Dockerfile installs `git` with `--no-install-recommends`
and no `openssh-client`. With the flag on, boot now fails at
`git ls-remote origin` (`config/initializers/tasks-sync.ts`), so the flag
cannot be enabled until the container can push.

## Acceptance criteria

- [ ] The trailmap container can push to the tasks remote (an `openssh-client`
      install plus a deploy key mounted read-only, or an HTTPS remote with a
      token from dokku config), documented in docs/deploy.md, "The tasks CLI in
      trailmap".
- [ ] `docker exec trailmap.web.1 git -C $TASKS_DIR ls-remote --exit-code origin HEAD`
      succeeds on the production host.
- [ ] The credential is scoped to the tasks repo only.
