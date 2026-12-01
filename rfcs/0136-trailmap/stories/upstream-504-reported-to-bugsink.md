---
title: "upstream-504-reported-to-bugsink"
status: in-progress
updated: 2026-12-01
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trailmap#229
claim: "2026-12-01T17:56:29Z"
assignee: "release-alert-live-preview-check"
blocked-by: null
closed-reason: null
---

## Context

trailmap#221 gives nginx's own 502/503/504 a trailmap page and writes each to `/var/log/nginx/<app>-upstream-error.log` (`nginx.conf.sigil`, `location = /upstream-error.html`). None of them reaches Bugsink. Host nginx cannot resolve `bugsink.web` on the `fleet` network, and Bugsink's public URL is behind SSO.

## Acceptance criteria

- Every line in `<app>-upstream-error.log` becomes a Bugsink event. For example, a box cron tails the log and posts a Sentry envelope to the DSN, or nginx mirrors the request to a fleet-reachable endpoint.
- docs/deploy.md "Detecting a hang" names the event instead of the log alone.
