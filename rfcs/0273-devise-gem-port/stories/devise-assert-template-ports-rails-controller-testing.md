---
title: "Port rails-controller-testing's assert_template and drop devise's two template recorders"
status: done
updated: 2026-12-14
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11424
claim: "2026-12-14T11:26:01Z"
assignee: "devise-assert-template-ports-rails-controller-testing"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/Gemfile:12` loads `rails-controller-testing` for `assert_template`; Rails' own method only raises that it was extracted (`vendor/rails/v8.1.4.1/actionpack/lib/action_controller/template_assertions.rb:7-9`). The gem is not vendored. trails has two hand-written recorders with one shared matcher:

- `packages/devise/test/support/http-method-compatibility.ts:13-58`: `ControllerTestCase` subscribes to `!render_template.action_view` in `setup`, unsubscribes in `teardown`, and resets in a prepended `process`.
- `packages/devise/test/support/integration.ts:170-182`: a `Notifications.subscribed` block around the integration session's `process`.

`assertRendered` ports only the gem's String arm, with trailing path segments, and was written from memory in trails#11377. It has not been checked against the gem source.

## Acceptance criteria

- `rails-controller-testing` is a source in `vendor/sources.ts` at a pinned tag, and its template assertions are ported at their Rails names, with every `assert_template` arm.
- Devise's controller and integration tests use that one port. `assertRendered` and both recorders in `packages/devise/test/support/` are deleted.
- The sessions controller tests whose template is rendered by the failure app's recall (`vendor/devise/v5.0.4/test/controllers/sessions_controller_test.rb:33,74`) still pass.
