---
title: "devise: port Controllers::UrlHelpers, StoreLocation, Rememberable, ScopedViews and Responder"
status: in-progress
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: devise-controllers
packages: ["devise"]
deps: [devise-controllers-helpers]
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11292
claim: "2026-12-09T13:51:36Z"
assignee: "devise-routes"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/lib/devise/controllers/{url_helpers (69), store_location (76),
rememberable (56), scoped_views (19), responder (35)}.rb`. `Responder`
subclasses `ActionController::Responder` (responders). Test
`test/controllers/url_helpers_test.rb` (67).

`test/controllers/url_helpers_test.rb` moved to
`devise-controllers-helpers-and-url-helpers-tests`: it is a
`Devise::ControllerTestCase` test, which sits on `Devise::Test::ControllerHelpers`
(`devise-test-helpers`), and that story depends on this one.

## Acceptance criteria

- Five files ported, covered by `*.trails.test.ts` files beside them.
