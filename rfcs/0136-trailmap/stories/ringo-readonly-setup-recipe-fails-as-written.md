---
title: "docs/deploy.md's ringo-readonly setup fails as written: conf copy, proxy and DNS"
status: done
updated: 2026-12-05
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trailmap#248
claim: "2026-12-05T03:11:20Z"
assignee: "audits-fullscreen-toggle-covers-frame-text"
blocked-by: null
closed-reason: null
---

## Context

Running docs/deploy.md's "Previews read ringo through a GET-only proxy" one-time setup for trailmap#237 hit three problems:

1. `cp config/ringo-readonly/default.conf /home/dokku/ringo-readonly/default.conf` fails for the deploy user (Permission denied): the app dir is dokku's. The `storage:mount` before it had already been recorded, so the first `git:from-image` deploy made Docker create `default.conf` as a root-owned **directory**, and nginx failed to start. The fix needed a container to `rmdir` it and copy the file in.
2. `apps:create` enables a public vhost and, through the dns plugin, creates `ringo-readonly.deanoftech.com` in Route53. `domains:disable` is not enough to drop the host nginx config: `proxy:disable` was also run so no listener is rendered (see the nginx section's port-collision history). The DNS record was left behind.
3. The first `git:from-image` deploy failed (missing conf), and a later `ps:rebuild` said "no commits stored at trunk", so `git:from-image` had to be run again.

## Acceptance criteria

- The recipe puts the conf in place before the first deploy, as a path the deploy user can write (or says `sudo`), and before `storage:mount` is used.
- It runs `proxy:disable` and disables or removes the app's DNS record.
- It is checked by running it on a scratch app name, and the result is recorded in the PR.
