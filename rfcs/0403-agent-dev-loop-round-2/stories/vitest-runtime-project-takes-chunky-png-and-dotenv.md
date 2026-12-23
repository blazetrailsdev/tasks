---
title: "Vitest: chunky-png and dotenv, and any other package that can, move to the runtime project"
status: in-progress
updated: 2026-12-23
rfc: "0403-agent-dev-loop-round-2"
cluster: test-startup
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11737
claim: "2026-12-23T01:26:25Z"
assignee: "stale-story-references-judges-only-the-prs-citations"
blocked-by: null
---

## Context

Packages outside `RUNTIME_PACKAGES` (`vitest.config.ts`) load seven setup files for actionview, arel, nokogiri and mail. Two of them do not need any. With the packages added to the list on trails `f6b0aa36fe`:

- chunky-png: 15 files, 208 tests pass.
- dotenv: 7 files, 104 tests pass, in 6.9s.
- libxml-ruby: 63 of 99 tests fail.

omniauth, already in `runtime`, ran one file in 6.8s at a load where chunky-png in `other` took 31s to 37s.

## Acceptance criteria

- [ ] chunky-png and dotenv are in `RUNTIME_PACKAGES`.
- [ ] libxml-ruby, tooling-only `parity`, omniauth-openid and rqrcode are each tried. Each one moves, or the PR body names the state it lacks.
- [ ] No test is skipped or changed to make a package fit, except to import what it uses.
- [ ] CI still runs every file, and `pnpm guards` passes.
