---
title: "ringo: run a trails release in a tmux window, as a deploy runs"
status: done
updated: 2026-12-08
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: "2026-12-08T14:24:08Z"
assignee: "ringo-release-runner"
blocked-by: null
closed-reason: null
---

## Context

trailmap's `/releases` page (story `trailmap-releases-dashboard`) starts and
watches a trails release. ringo is the process that can run host commands: a
deploy is a tmux window whose output is piped to a pane log
(`webhook/deploys.go`, `DeployStore`). A release needs the same, with a
longer script.

## Acceptance

- `POST /release/start` with `{"version":"0.1.0-alpha0.9"}` opens a tmux
  window in a clean trails checkout of `origin/main`, pipe-panes it, and runs:
  `pnpm release:bootstrap --dry-run`, `pnpm release:bootstrap`,
  `pnpm release:version <v>` on a `release/v<v>` branch, commit, push,
  `gh pr create --draft=false` titled `chore(release): v<v>`, `gh pr checks
--watch`, waits for the merge, then waits on release-tag.yml and
  release.yml (`gh run watch`). Each step prints a marker line
  `::release-step <name> <start|ok|fail>` so a reader can build a timeline.
- `POST /release/tag` with `{"version":...}` tags the merge sha and pushes the
  tag, for when release-tag.yml fails.
- `GET /api/releases` returns the runs, newest first, as `/api/deploys` does
  (id, version, status, started, seconds, logFile, pr, error), and
  `GET /releases/output?id=` the run's log.
- Refuses a second start while one is running.
- Validates `version` against `^\d+\.\d+\.\d+(-[0-9A-Za-z.]+)?$` before it
  reaches a shell, on both `release/start` and `release/tag`, and refuses
  anything else with a 400. trailmap relays the bodies as they come.
- `GET /api/releases` and `GET /releases/output` have no side effects: trailmap
  previews reach them through the read-only ringo proxy
  (`config/ringo-readonly/default.conf`).
