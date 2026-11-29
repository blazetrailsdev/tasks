---
title: "Vendor Campfire v1.5.13 for the example port"
status: in-progress
updated: 2026-11-29
rfc: "0262-campfire-port"
cluster: campfire-app
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#10888
claim: "2026-11-28T23:55:07Z"
assignee: "campfire-port-mega"
blocked-by: null
---

## Context

RFC § Design. Writebook is vendored as `writebook` at `v1.2.9` in
`vendor/sources.ts:913-923`. Campfire is `https://github.com/basecamp/once-campfire.git`,
MIT (`MIT-LICENSE`).

## Acceptance criteria

- [ ] a `campfire` entry at `v1.5.13` in `vendor/sources.ts`, `packages: []`
- [ ] `pnpm vendor:fetch` populates `vendor/campfire/v1.5.13`
