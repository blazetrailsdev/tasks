---
title: "release-alert-live-preview-check"
status: in-progress
updated: 2026-12-02
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trailmap#234
claim: "2026-12-02T16:56:25Z"
assignee: "release-alert-live-preview-check"
blocked-by: null
closed-reason: null
---

## Context

trailmap#216 added `scripts/smoke-release-alert.sh`, a CI step that proves `bin/release`'s failure mail against a local SMTP sink. The second criterion of release-alert-ci-and-live-check was left undone: a real failing release on a dokku preview app (`scripts/preview.sh`).

## Acceptance criteria

- Deploy a preview app with a deliberately broken migration. The `bin/release` mail reaches `EMAIL` with the last lines of the failure.
- The preview's previous containers stay live (`docker ps` shows the old container id, and the page still serves).
