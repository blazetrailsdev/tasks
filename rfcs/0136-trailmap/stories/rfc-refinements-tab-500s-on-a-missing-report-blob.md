---
title: "RFC Refinements tab answers 500 when a stored report's blob file is missing"
status: in-progress
updated: 2026-12-02
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trailmap#236
claim: "2026-12-02T23:16:58Z"
assignee: "a-same-second-audit-post-is-answered-as-a-replay-and-dropped"
blocked-by: null
closed-reason: null
---

## Context

Found comparing the two apps for trailmap#233 (2026-12-02). Booted against a
copy of the live tasks database with no report blobs on disk,
`GET /rfc/0136-trailmap/refinements` answered 500 on both apps:
`ActiveStorage::FileNotFoundError`, raised from the disk service's download
(`File.binread path_for(key)` on the Rails side; the trails side throws
`FileNotFoundError` from the same place). An RFC with no stored reports
renders fine.

So one refinement row whose blob file is missing (a dev boot, a preview built
from a database copy without the storage directory, a lost file) takes the
whole tab down, on `app/controllers/rfc-pages-controller.ts` `refinements` and
`rails/app/controllers/rfc_pages_controller.rb` `refinements` alike.

Expected: the tab renders, and the report whose file is missing says so in
its place.

## Acceptance criteria

- `/rfc/<id>/refinements` answers 200 when a refinement's blob file is missing, and names the report that could not be read.
- The same output in both apps, with a test on each side that removes the blob file.
- Check whether `/audits` reads its reports the same way and fix it in the same change if so.
