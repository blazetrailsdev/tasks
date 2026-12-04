---
title: "activestorage-proxy-rotated-session-cookie-test"
status: draft
updated: 2026-12-04
rfc: "0191-rails-8-0-5-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/rails/v8.0.5.2/activestorage/test/controllers/blobs/proxy_controller_test.rb:170-189`,
"a session cookie under a rotated secret is not rewritten", added by the 8.0.5.2
security release, is the one test of `port-rails-8-0-5-2-activestorage-security-tests`
left unported. It reads `Rails.application.config.session_options[:key]`, builds a
cookie jar from `Rails.application.env_config`, and merges
`action_dispatch.cookies_rotations` into `env_config` (`with_env_config`, `:223-231`).
activestorage's test harness (`packages/activestorage/test/support/database/setup.ts:54-89`)
stubs `TopLevel.Trails.application` with `envConfig: () => ({})` and no `config`, so
none of those reads exist and the integration stack carries no session middleware.

## Acceptance criteria

- [ ] `TopLevel.Trails.application` in the activestorage test setup is the `Dummy` app (or exposes its `config` and a persistent `envConfig()`), with the session cookie store in its middleware as the Rails dummy app has
- [ ] "a session cookie under a rotated secret is not rewritten" is ported by name in `packages/activestorage/test/controllers/blobs/proxy-controller.test.ts` and passes
