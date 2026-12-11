---
title: "vendor-webrat-source"
status: closed
updated: 2026-12-11
rfc: "0273-devise-gem-port"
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
closed-reason: "PERMANENT: webrat is not ported or vendored. Tests written against it run no browser: they stay IntegrationTests and query the session's last response with @testing-library/dom over jsdom (operator ruling 2026-12-11; trails CONTRIBUTING.md, 'Porting a webrat call')."
---

## Context

devise's integration tests drive pages through webrat
(`vendor/devise/v5.0.4/test/test_helper.rb:17-21`, `Webrat.configure { |c| c.mode = :rails }`,
overrides in `vendor/devise/v5.0.4/test/support/webrat/integrations/rails.rb` and
`test/support/webrat/matchers.rb`). webrat is not in `vendor/sources.ts`, so
`devise-integration-test-webrat-session` has no Ruby source to port
`Webrat::Methods`, `Webrat::Matchers`, `Webrat::Scope`, `Webrat::Form` /
`Webrat::Field` and `Webrat::RailsAdapter` from, and cannot cite `file:line`.
devise's Gemfile pins webrat (`vendor/devise/v5.0.4/Gemfile:23`); the gem's last
release is 0.7.3 (`brynary/webrat` on GitHub), resolved by `vendor/devise/v5.0.4/Gemfile.lock:281`.

## Acceptance criteria

- `vendor/sources.ts` gains a `webrat` source at the ref devise's Gemfile.lock
  resolves, with a `sources.lock.json` entry, fetched by `pnpm vendor:fetch`.
- `vendor/webrat/<ref>/lib/webrat/core/{methods,matchers,scope,session}.rb`
  and `lib/webrat/core/elements/{form,field}.rb` are readable from a worktree.
- No parity enrollment is required: the port lives in devise's test support.
