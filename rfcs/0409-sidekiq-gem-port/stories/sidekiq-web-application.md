---
title: "Port the Web UI routes"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-web
packages: [sidekiq]
deps: [sidekiq-web-views-and-assets]
deps-rfc: []
est-loc: 700
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:36:41Z"
assignee: "sidekiq-web-application"
blocked-by: null
closed-reason: null
---

## Context

`web/application.rb` (480 lines): every page and form action.

## Acceptance criteria

- [ ] The file is ported, and the UI mounts in a trails app's routes.
- [ ] `web_test.rb` (68), `webext_test.rb` (1) and `filtering_test.rb` (3) are ported under their Ruby names and pass.
- [ ] A cross-site POST is refused as upstream refuses it.
- [ ] `parity:api` lists no missing member in these files.

## Notes

If the 68 tests do not fit the PR limit, file the remainder as its own story.
