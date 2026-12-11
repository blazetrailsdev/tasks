---
title: "devise-integration-test-webrat-session"
status: blocked
updated: 2026-12-11
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps:
  - vendor-webrat-source
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-11T13:11:35Z"
assignee: "devise-failure-app-recall-tests"
blocked-by: "needs webrat vendored: vendor-webrat-source"
closed-reason: null
---

## Context

devise's integration tests drive pages through webrat (`vendor/devise/v5.0.4/test/test_helper.rb:17-21`,
`Webrat.configure { |c| c.mode = :rails }`, plus the overrides in `test/support/webrat/`): `visit`,
`fill_in 'password', with: …`, `click_button 'Sign up'`, `assert_have_selector`, `assert_contain`.
trails has no webrat port. `packages/devise/test/helpers/devise-helper.test.ts` (from
`vendor/devise/v5.0.4/test/helpers/devise_helper_test.rb`) therefore posts the form's params directly
with `IntegrationTest#post` and asserts on `response.body`, where Rails fills the rendered form by label
and clicks its submit button. Every `test/integration/*_test.rb` story in this RFC
(`devise-integration-authenticatable-test`, `devise-integration-confirmable-recoverable-registerable-test`,
`devise-integration-remaining-tests`) needs the same surface.

## Acceptance criteria

- A webrat-equivalent session for `Devise::IntegrationTest` (`packages/devise/test/support/http-method-compatibility.ts`):
  `visit`, `fillIn(label, { with })`, `check`, `clickButton`, `clickLink`, `assertHaveSelector`,
  `assertContain`, reading the rendered page (rails-dom-testing / Nokogiri port) and submitting the form
  it finds, as webrat's rails mode does.
- `devise-helper.test.ts` is rewritten onto it, line for line against `devise_helper_test.rb`.
