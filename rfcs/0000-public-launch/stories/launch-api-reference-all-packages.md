---
title: "Website: API reference for every published package, not six"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: surfaces
packages: ["website"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/website/typedoc.config.mjs` on main (2026-12-04) lists six entry points: arel, activemodel, activerecord, activesupport, rack and actionpack. There are 70+ published packages, so actionview, activejob, actionmailer, actioncable, activestorage, actiontext, trailties and every gem port have no API reference. The docs home page's "API Reference" button points at arel's.

## Acceptance criteria

- [ ] The typedoc entry points come from the publish list (the packages without `"private": true`), not a hand-written array.
- [ ] Every published package has an API reference page, linked from its package page.
- [ ] `@internal` members stay excluded, as today.
- [ ] The site build fails when a published package has no API reference.
