---
title: "devise-integration-test-webrat-session"
status: done
updated: 2026-12-12
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11368
claim: "2026-12-12T00:30:04Z"
assignee: "devise-controllers-helpers-and-url-helpers-tests"
blocked-by: null
closed-reason: null
---

## Context

devise's integration tests drive pages through webrat
(`vendor/devise/v5.0.4/test/test_helper.rb:17-21`, `Webrat.configure { |c| c.mode = :rails }`,
overrides in `test/support/webrat/`). By operator ruling (2026-12-11) webrat is not ported or vendored,
and its tests run no browser: they stay `IntegrationTest`s, query the session's last response with
`@testing-library/dom` over jsdom, and send every request through the integration session. The mapping
is trails `CONTRIBUTING.md`, "Porting a webrat call" (trails#11351). An earlier Playwright design was
dropped because a real browser escapes redirects, validates and trims `type=email` fields, keeps a
second cookie jar, and cannot carry `header`'s env keys.

Calls used by `vendor/devise/v5.0.4/test/integration/**`: `assert_contain` 108, `fill_in` 90,
`visit` 39, `click_button` 37, `assert_have_selector` 14, `click_link` 13, `assert_not_contain` 13,
`within` 2, `assert_raise Webrat::NotFoundError` 3, `header` 4. The same tests read
`warden.authenticated?`, `assert_response`, `response.body`, `assert_template` and `current_url`.

`packages/devise/test/helpers/devise-helper.test.ts` currently posts form params with
`IntegrationTest#post` and asserts on `response.body`, where Rails fills the rendered form by label and
clicks submit.

## Acceptance criteria

- `@blazetrails/devise` gains `jsdom` and `@testing-library/dom` as devDependencies.
- `Devise::IntegrationTest`'s test support parses each response with jsdom and submits a form through
  the session (fields, clicked button, `action`, method or `_method`, raw `type=email` values), then
  follows redirects; nothing in it is named after a webrat method.
- `devise-helper.test.ts` is rewritten per the CONTRIBUTING table, line for line against
  `devise_helper_test.rb`.
- test-compare credits each `assert_contain` / `assert_not_contain` / `assert_have_selector` against its
  mapped assertion, so ported integration tests keep their assertion count.
