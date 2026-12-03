---
title: "devise: port Controllers::UrlHelpers, StoreLocation, Rememberable, ScopedViews and Responder"
status: draft
updated: 2026-12-02
rfc: "0000-devise-gem-port"
cluster: devise-controllers
packages: ["devise"]
deps: [devise-controllers-helpers]
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/lib/devise/controllers/{url_helpers (69), store_location (76),
rememberable (56), scoped_views (19), responder (35)}.rb`. `Responder`
subclasses `ActionController::Responder` (responders). Test
`test/controllers/url_helpers_test.rb` (67).

## Acceptance criteria

- Five files ported; test passes.
