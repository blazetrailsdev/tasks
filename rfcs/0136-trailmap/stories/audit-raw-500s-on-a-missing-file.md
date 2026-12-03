---
title: "/audits/<id>/raw answers 500 when the audit's file is missing"
status: in-progress
updated: 2026-12-03
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trailmap#239
claim: "2026-12-03T21:41:35Z"
assignee: "audit-raw-500s-on-a-missing-file"
blocked-by: null
closed-reason: null
---

## Context

trailmap#236 made `/audits/<id>` render a named notice when an audit's file is missing. `/audits/<id>/raw` still calls `audit.read()` unguarded, in `app/controllers/audits-controller.ts` (`raw`) and `rails/app/controllers/audits_controller.rb` (`raw`). That is the iframe source for an `.html` audit, so a missing `.html` audit still shows a 500 inside the frame.

## Acceptance criteria

- `raw` answers 404 with the same plain-text message as the show page when the file is missing (`ActiveStorage::FileNotFoundError`), in both apps.
- A test on each side deletes the blob file and requests `raw`.
