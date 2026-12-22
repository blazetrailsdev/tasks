---
title: "devise-passwordless: port the system specs on Vitest + Playwright"
status: in-progress
updated: 2026-12-22
rfc: "0388-devise-passwordless-gem-port"
cluster: passwordless-tests
packages: ["devise-passwordless"]
deps: ["devise-passwordless-dummy-app"]
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11721
claim: "2026-12-22T16:35:34Z"
assignee: "devise-passwordless-f72a"
blocked-by: null
closed-reason: null
---

## Context

`spec/dummy_app_config/shared_source/all/spec/system/**`: 18 examples beyond
the smoke test, across `combined_user/`, `passwordless_user/`,
`passwordless_confirmable_user/`, `password_user/`, plus
`shared/shared_passwordless_sign_in_examples.rb` (324 lines). Run per
packages/actionpack/CLAUDE.md, "System testing runs on Vitest".

## Acceptance criteria

- [ ] All 18 examples ported by name and passing; the shared examples become a
      shared function, their example names kept.
- [ ] Timecop calls become `travel_to` / fake timers.
