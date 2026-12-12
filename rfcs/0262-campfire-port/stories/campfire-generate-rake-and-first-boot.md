---
title: "Campfire: port generate.rake and boot the app with db:prepare and server"
status: in-progress
updated: 2026-12-12
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11378
claim: "2026-12-12T13:37:56Z"
assignee: "addressable-uri-idna-normalize-origin-and-equality"
blocked-by: null
closed-reason: null
---

## Context

`vendor/campfire/v1.5.13/lib/tasks/generate.rake` is unported, and the app has never been booted with `bin/trails server`. The campfire-app-skeleton AC "`bin/trails db:prepare` builds the schema and loads the fixtures" is unconfirmed.

## Acceptance criteria

- `lib/tasks/generate.rake` is ported.
- `bin/trails db:prepare` and `bin/trails server` run in development and the first-run page renders. Every boot failure found is fixed or filed.
