---
title: "Create the ringo-readonly app on the box, deploy btwhooks 303467e, and run one labelled preview through it"
status: in-progress
updated: 2026-12-03
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trailmap#237
claim: "2026-12-03T15:43:16Z"
assignee: "browser-runtime-drop-isolation-source-only-allowlist"
blocked-by: null
closed-reason: null
---

## Context

trailmap#227 added `config/ringo-readonly/default.conf` and wired `scripts/preview.sh` to it: when a dokku app `ringo-readonly` exists, each preview joins the `previews` network and gets `RINGO_BASE=http://ringo-readonly.web:8080`. Nothing has been created on the box yet. Until it is, previews still show no ringo data. A temporary container proved the topology (see #227's body).

btwebooks `303467e` (local branch `preview-script-from-head`, worktree `/mnt/theta/trails/worktrees/btwebooks-preview-script-from-head`) makes a same-repo PR run `preview.sh` from its own head, while forks and the sweep keep `origin/main`. It is committed and tested but not pushed to dokku.

## Acceptance criteria

- Run docs/deploy.md's "Previews read ringo through a GET-only proxy" one-time setup on the box (network `previews`, app `ringo-readonly` on `fleet previews`, conf mounted, `nginx:1.27-alpine`).
- Deploy btwhooks with 303467e.
- Label one same-repo trailmap PR `preview`. Its preview's /dashboard, /sessions, /deploys and a /panes/<n> show live ringo data, and the fleet controls are hidden.
- `docker logs ringo-readonly` shows only GETs to listed paths, and a POST from the preview container gets a 403.
