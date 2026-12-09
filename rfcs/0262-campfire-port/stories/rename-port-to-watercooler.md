---
title: "Campfire example: rename the port to Watercooler"
status: closed
updated: 2026-12-09
rfc: "0262-campfire-port"
cluster: campfire-app
packages: ["examples"]
deps: ["campfire-app-skeleton"]
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "named chat instead"
---

## Context

RFC § Design (The app): "Like Bookshelf, it ships under its own name and
without 37signals' marks." The port is named Watercooler. The upstream source
stays Campfire (`basecamp/once-campfire`): `vendor/sources.ts`, receipts and
parity references keep naming it, and the story slugs keep their `campfire-`
prefix.

## Acceptance criteria

- [ ] `examples/campfire` moved to `examples/watercooler` with `git mv`; package name, app module/class name, workspace and CI references updated
- [ ] User-facing name changed to Watercooler: page titles, manifest/PWA name, layouts, seed and fixture strings, README
- [ ] No 37signals or Campfire logo/marks among the shipped images
- [ ] Upstream references (vendor entry, receipt paths, `PENDING-VIEWS: campfire-views` markers) still resolve to the Campfire source
- [ ] App stories not yet landed are pointed at `examples/watercooler` (story bodies updated)
- [ ] App test suite green after the rename

## Notes

Land right after `campfire-app-skeleton`, while few files exist under the
app directory, so later app stories write into `examples/watercooler`
directly instead of rebasing over a move.
