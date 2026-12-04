---
title: "Install the upstream-error Bugsink cron on the box and see one real event"
status: blocked
updated: 2026-12-04
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: null
claim: "2026-12-04T17:46:18Z"
assignee: "browser-runtime-drop-isolation-source-only-allowlist"
blocked-by: "needs root's crontab on the box; agent has no sudo. Owner runs: sudo crontab -e with the line scripts/upstream-error-bugsink.sh --crontab prints"
closed-reason: null
---

## Context

trailmap#229 added `scripts/upstream-error-bugsink.sh`, which turns each line of
`/var/log/nginx/<app>-upstream-error.log` into a Bugsink event. It was verified
live against the production DSN with a synthetic log, but its crontab entry was
never installed (it needs root on the box). Until it is, nginx's own
502/503/504 still never reach Bugsink. trailmap-rails has the same log and is
not covered either.

## Acceptance criteria

- Root's crontab carries the line `scripts/upstream-error-bugsink.sh --crontab`
  prints, for `trailmap` and for `trailmap-rails` if its upstream-error log
  exists, run from a checkout that tracks main.
- One real upstream 504 (e.g. a request to a deliberately stalled preview app),
  or a line appended to the live log, shows up as a Bugsink event within two
  minutes; record the event link in the PR or the story.
- `/var/lib/trailmap-upstream-error/<app>.offset` exists afterwards.
