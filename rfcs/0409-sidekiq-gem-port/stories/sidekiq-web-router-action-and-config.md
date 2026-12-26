---
title: "Port the Web UI router, actions and config"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-web
packages: [sidekiq]
deps: [sidekiq-api-processes-and-work]
deps-rfc: []
est-loc: 650
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:36:47Z"
assignee: "sidekiq-web-router-action-and-config"
blocked-by: null
closed-reason: null
---

## Context

`web.rb` (140 lines), `web/router.rb` (91), `web/action.rb` (178) and `web/config.rb` (117), on `@blazetrails/rack`. `web.rb:138-140` also requires the application and, through it, the helpers; the stories that port those add the imports.

## Acceptance criteria

- [ ] The files are ported, and the app passes `Rack::Lint`.
- [ ] `web_router_test.rb` (10) and `web_action_flash_test.rb` (4) are ported under their Ruby names and pass.
- [ ] `parity:api` lists no missing member in these files.
