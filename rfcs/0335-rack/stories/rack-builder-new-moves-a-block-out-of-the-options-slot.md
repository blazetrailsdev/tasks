---
title: "rack: Builder.new moves a block passed in the options slot across"
status: draft
updated: 2026-12-19
rfc: "0335-rack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Rack::Builder#initialize(default_app = nil, **options, &block)` (`vendor/rack/v3.2.4/lib/rack/builder.rb:116`) tells the block apart from the options by syntax. `packages/rack/lib/builder.ts:26` takes `(defaultApp, options = {}, block?)` and never moves a function passed in the options slot across, so `config.middleware.use(OmniAuth::Builder) { provider :developer }` ported as `middleware.use(Builder, (b) => ...)` silently drops the block (the stack calls `new Builder(app, block)`). trails#11582's app test had to pass `{}` explicitly.

## Acceptance criteria

- [ ] `new Builder(app, block)` runs the block, as the Ruby signature does (move-across at the top of `constructor`, per CLAUDE.md "An optional positional before trailing options or a block").
- [ ] `config.middleware.use(OmniAuth.Builder, (b) => b.provider("developer"))` mounts the provider; `packages/omniauth/test/omniauth-in-a-trails-app.trails.test.ts` drops its `{}`.
