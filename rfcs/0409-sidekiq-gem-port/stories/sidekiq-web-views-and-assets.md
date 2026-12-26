---
title: "Port the Web UI views and assets"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-web
packages: [sidekiq]
deps: [sidekiq-web-helpers-and-locales]
deps-rfc: []
est-loc: 700
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:36:50Z"
assignee: "sidekiq-web-views-and-assets"
blocked-by: null
closed-reason: null
---

## Context

The 22 ERB templates under `web/views`, and `web/assets`. Sidekiq renders with plain ERB, not Action View.

## Acceptance criteria

- [ ] Each template is a `.html.tse` file compiled at build time.
- [ ] Assets are copied unchanged. The bundled Chart.js files keep their own licence headers and are named in NOTICE.
