---
title: "trailmap: POST /stories runs the tasks CLI's new under the checkout lock"
status: in-progress
updated: 2026-12-20
rfc: "0393-ringo-tasks-via-trailmap"
cluster: trailmap-api-gaps
packages: []
deps: ["trailmap-checkout-lock-across-processes"]
deps-rfc: []
est-loc: 150
priority: null
pr: trailmap#284
claim: "2026-12-20T02:23:48Z"
assignee: "trailmap-checkout-lock-across-processes"
blocked-by: null
closed-reason: null
---

## Context

ringo's CI-fixer (`webhook/ci_fixer.go:321`) and stats-fixer
(`webhook/statsfixer.go:148`) file RFC 0061 stories with `tasks new <rfc> <id>
--title … --status ready --priority 0 [--body-file …] [--allow-empty]`.
`newStory` (tasks `src/authoring.ts`) refuses closed, superseded and
non-active-for-`ready` RFCs and retired buckets. It runs validate and
markdownlint, widens the README's `packages`/`clusters`, authors in a scratch
worktree at `origin/main`, then commits, pushes and ingests. Running the CLI
keeps all of that. Porting it is 0136's narrowed
`move-authoring-and-ingest-into-trailmap`.

## Acceptance criteria

- [ ] `POST /stories` takes `rfc`, `id`, `title`, `status`, `priority`, `body`
      and `allow_empty`. It writes `body` to a temp file, runs the CLI's `new`
      with `TASKS_DIR` set to trailmap's checkout under the checkout lock, and
      answers `{ ok, error, exit_code }` like the mutations API (error = the
      CLI's `error: …` text).
- [ ] Tests cover the happy path, "already exists" (non-200 status, CLI text kept
      verbatim, which `statsfixer.go` matches), and a refused closed RFC.
- [ ] Arguments reach the CLI as an argv array, never through a shell.
