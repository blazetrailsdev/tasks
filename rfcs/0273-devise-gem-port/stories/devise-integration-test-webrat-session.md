---
title: "devise-integration-test-webrat-session"
status: blocked
updated: 2026-12-11
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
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

devise's integration tests drive pages through webrat
(`vendor/devise/v5.0.4/test/test_helper.rb:17-21`, `Webrat.configure { |c| c.mode = :rails }`,
overrides in `test/support/webrat/`). By operator ruling (2026-12-11) webrat is not ported or
vendored: like Capybara (`packages/actionpack/CLAUDE.md`, "System testing runs on Vitest"), each
webrat call is written as the Playwright `page` locator and `expect.element` assertion that holds
the same fact. No `visit` / `fillIn` / `assertContain` DSL is added under any name.

Calls used by `vendor/devise/v5.0.4/test/integration/**`: `assert_contain` 108, `fill_in` 90,
`visit` 39, `click_button` 37, `assert_have_selector` 14, `click_link` 13, `assert_not_contain` 13,
`within` 2. Mapping (CONTRIBUTING.md, "Porting a webrat call"):

| webrat                     | Playwright                                                              |
| -------------------------- | ----------------------------------------------------------------------- |
| `visit path`               | `await page.goto(path)`                                                 |
| `fill_in 'x', with: v`     | `await page.getByLabel("x").fill(v)`                                    |
| `check 'x'`                | `await page.getByLabel("x").check()`                                    |
| `click_button 'x'`         | `await page.getByRole("button", { name: "x" }).click()`                 |
| `click_link 'x'`           | `await page.getByRole("link", { name: "x" }).click()`                   |
| `assert_contain 'x'`       | `await expect.element(page.locator("body")).toHaveTextContent("x")`     |
| `assert_not_contain 'x'`   | `await expect.element(page.locator("body")).not.toHaveTextContent("x")` |
| `assert_have_selector sel` | `await expect.element(page.locator(sel)).toBeInTheDocument()`           |
| `within sel do … end`      | a locator scoped to `page.locator(sel)`                                 |

`packages/devise/test/helpers/devise-helper.test.ts` currently posts form params with
`IntegrationTest#post` and asserts on `response.body`, where Rails fills the rendered form by label
and clicks submit.

## Acceptance criteria

- `Devise::IntegrationTest` runs on the `SystemTestCase` carrier (Rack app in an in-process Vite dev
  server, Playwright page, fixture transaction shared with the server, Node Vitest worker).
- `devise-helper.test.ts` is rewritten onto Playwright per the table, line for line against
  `devise_helper_test.rb`; no webrat-named helper exists in the diff.
- test-compare credits each `assert_contain` / `assert_not_contain` / `assert_have_selector` against
  the matching `expect.element` assertion, so ported integration tests keep their assertion count.
- The devise integration tests run in a CI lane that already installs the browser.
