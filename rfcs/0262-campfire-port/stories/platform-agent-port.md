---
title: "platform-agent: port platform_agent"
status: in-progress
updated: 2026-11-29
rfc: "0262-campfire-port"
cluster: campfire-deps
packages: [platform-agent]
deps: [useragent-port]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#10888
claim: "2026-11-28T23:55:07Z"
assignee: "campfire-port-mega"
blocked-by: null
---

## Context

RFC § Design. 119 lines. Campfire's `ApplicationPlatform < PlatformAgent`
(`app/models/application_platform.rb`) defines `ios?`, `android?`,
`mac?`, `chrome?` and others on top of it.

## Acceptance criteria

- [ ] platform_agent 1.0.1 vendored, `packages/platform-agent` created
- [ ] the gem's tests ported and passing
- [ ] the new package registered as a new package needs (`ci.yml` lanes, the workspace guard fixture, `vendor/sources.ts`)
