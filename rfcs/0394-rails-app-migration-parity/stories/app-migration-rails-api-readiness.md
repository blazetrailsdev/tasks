---
title: "Rails API usage readiness: unported Rails APIs an app calls, per level"
status: in-progress
updated: 2026-12-26
rfc: "0394-rails-app-migration-parity"
cluster: app-readiness
packages: [parity, app-parity]
deps: [app-migration-level-taxonomy-and-report]
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11894
claim: "2026-12-26T18:18:20Z"
assignee: "app-migration-jobs-mailers-channels-level"
blocked-by: null
closed-reason: null
---

## Context

The api-compare manifests know which Rails methods trails has ported. Nothing reads an app's call sites against them, so a fully ported model
can still depend on an unported framework API.

## Acceptance criteria

- [ ] App Ruby is scanned with Prism for calls whose receiver resolves to a
      Rails constant or an AR / AC / AJ base-class method (`where`, `redirect_to`,
      `perform_later`, …), including calls from macros' implicit receivers.
- [ ] Each call is resolved against the manifests to ported or
      unported, with the Rails `file:line`.
- [ ] The report lists, per level, the unported APIs the app calls with call
      counts and app call sites; `--json` carries the same.
- [ ] Unresolvable receivers are counted and listed, not dropped.
- [ ] Verified on Campfire (RFC 0262's vendored app).
