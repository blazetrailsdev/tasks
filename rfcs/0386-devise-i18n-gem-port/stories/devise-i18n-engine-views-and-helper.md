---
title: "devise-i18n: port DeviseI18n::Engine and the 14 translated views"
status: in-progress
updated: 2026-12-22
rfc: "0386-devise-i18n-gem-port"
cluster: devise-i18n-views
packages: ["devise-i18n"]
deps: ["devise-i18n-package-setup"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11728
claim: "2026-12-22T22:38:43Z"
assignee: "devise-i18n-engine-views-and-helper"
blocked-by: null
closed-reason: null
---

## Context

`lib/devise-i18n/railtie.rb:4-12` (`isolate_namespace`, `on_load(:action_controller) { helper DeviseI18n::ViewHelpers if respond_to?(:helper) }`)
and `app/views/devise/**/*.html.erb` (14). RFC § Design 4.

## Acceptance criteria

- [ ] Engine ported; its view path wins over devise's, so a devise controller
      renders the devise-i18n view.
- [ ] All 14 views ported as `.html.tse`, file names as devise's port has them.
