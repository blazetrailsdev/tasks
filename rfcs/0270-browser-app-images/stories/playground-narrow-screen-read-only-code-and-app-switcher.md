---
title: "Narrow screens get an app switcher and a read-only code view"
status: in-progress
updated: 2026-12-07
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11240
claim: "2026-12-07T19:43:56Z"
assignee: "playground-generate-dialog-groups-and-describes-generators"
blocked-by: null
closed-reason: null
---

## Context

Reported in the 2026-12-06 hands-on review of <https://blazetrails.dev/playground/> (new app "Trailhead" from the empty starter, scaffold + model generators, edits, console, Database tab, reload). At ≤768px the playground is run-only with a clear message (good). A read-only code view or an app switcher would still help there. Related: `playground-phone-skips-monaco`.

## Acceptance criteria

- [ ] Narrow layout offers an app switcher
- [ ] Narrow layout offers a read-only file view (no Monaco)
