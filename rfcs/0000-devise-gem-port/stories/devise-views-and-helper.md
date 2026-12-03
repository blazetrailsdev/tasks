---
title: "devise: port app/views/devise templates, DeviseHelper and config/locales/en.yml"
status: draft
updated: 2026-12-02
rfc: "0000-devise-gem-port"
cluster: devise-views-mailers
packages: ["devise"]
deps: [devise-controller-base-and-sessions]
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 4. 14 templates under `vendor/devise/v5.0.4/app/views/devise/**`
(sessions, registrations, passwords, confirmations, unlocks, shared,
mailer) as `.html.tse`; `app/helpers/devise_helper.rb`;
`config/locales/en.yml`. Test `test/helpers/devise_helper_test.rb` (47).

## Acceptance criteria

- Templates rendered by the engine's view path; locale loaded by the engine.
- Test passes.
