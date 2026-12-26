---
title: "Port the Web UI helpers and locales"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-web
packages: [sidekiq]
deps: [sidekiq-web-router-action-and-config]
deps-rfc: []
est-loc: 600
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:36:44Z"
assignee: "sidekiq-web-helpers-and-locales"
blocked-by: null
closed-reason: null
---

## Context

`web/helpers.rb` (496 lines) and the 30 files under `web/locales`.

## Acceptance criteria

- [ ] The helpers are ported; the locale files are copied unchanged and loaded with `YAML.safe_load`.
- [ ] The 30 tests of `web_helpers_test.rb` are ported under their Ruby names and pass.
- [ ] Text from job arguments and error messages is escaped, with a test for each.
- [ ] `parity:api` lists no missing member in these files.
