---
title: "ringo re-pins trailmap's bump PR to the release on request"
status: draft
updated: 2026-12-23
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

**Repo:** ringo (btwebooks `webhook/releases.go` at 20cc555), then a button in trailmap.

ringo's `repin_consumer` (`webhook/releases.go:624`) moves trailmap's bump PR from the release candidate to the release. It runs only at the end of ringo's own release or tag run. When v0.1.0-alpha0.17 was finished outside a run, on 2026-12-22, trailmap#287 stayed on `0.1.0-alpha0.17-rc.g4dc89a5` and was moved by hand.

trailmap#289 makes the run page say so: a published version whose open bump PR still pins its candidate gets a note. It offers no action, because ringo has no endpoint for one.

## Acceptance criteria

- ringo accepts a re-pin request for a version that is on npm and has an open `bump/v<version>` PR, and runs `repin_consumer` for it. Any other version is refused, with the reason.
- trailmap's fleet control relay allows it, and the note on the run page gets a button that posts it.
- A test in `webhook/` covers a re-pin, a version not on npm, and a version with no open bump PR.
