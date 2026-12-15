---
title: "rails-twin-release-controls"
status: draft
updated: 2026-12-15
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

# The Rails twin's fleet control allowlist lacks release/start and release/tag

## Context

`config/fleet.ts` `FLEET_CONTROLS` lists `release/start` and `release/tag`,
which `/releases` posts through `/fleet/control`. `rails/lib/fleet.rb`
`Fleet::CONTROLS` does not, so on the Rails twin those buttons get 404
"Not a fleet control". Noticed while adding the Status box's controls
(trailmap#276). The same request produces different output in the two apps,
which CLAUDE.md forbids.

## Acceptance criteria

- `Fleet::CONTROLS` matches `FLEET_CONTROLS` entry for entry.
- A test on each side that holds the two lists to the same set.
