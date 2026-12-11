---
title: "devise: port app/views/devise templates, DeviseHelper and config/locales/en.yml"
status: in-progress
updated: 2026-12-11
rfc: "0273-devise-gem-port"
cluster: devise-views-mailers
packages: ["devise"]
deps: [devise-controller-base-and-sessions]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11341
claim: "2026-12-11T01:02:31Z"
assignee: "devise-engine-autoloads-app-controllers"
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
