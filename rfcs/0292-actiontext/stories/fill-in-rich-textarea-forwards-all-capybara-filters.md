---
title: "fillInRichTextarea forwards every Capybara filter, not just id/class/text"
status: draft
updated: 2026-12-16
rfc: "0292-actiontext"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`ActionText::SystemTestHelper#fill_in_rich_textarea(locator = nil, with:, **)` forwards every
keyword to `find(:rich_textarea, locator, **)`
(`vendor/rails/v8.1.4.1/actiontext/lib/action_text/system_test_helper.rb:37-38`), so any Capybara
filter applies: `visible`, `wait`, `match`, `exact`, `count`, `exact_text`, `style` and the rest
(capybara-3.40.0 `lib/capybara/queries/selector_query.rb:11-12`).

trails' `fillInRichTextarea` (`packages/actiontext/lib/system-test-helper.ts`, trails#11495)
supports only `id`, `class` and `text`. `text` is a case-sensitive escaped RegExp passed as
Playwright's `hasText`. Every other key raises `ArgumentError`. trails has no Capybara.

## Acceptance criteria

- [ ] `fillInRichTextarea` accepts the Capybara global and node filters that the rich_textarea
      selector admits. Each maps onto Playwright: `visible` → `locator.filter({ visible })`, `wait` →
      the locator timeout, `exact_text` → an anchored RegExp, `count`/`match` → count assertions before
      `evaluate`.
- [ ] A key Capybara itself rejects raises Capybara's `ArgumentError`
      ("Invalid option(s) …, should be one of …").
- [ ] System tests cover `visible: false` and `exact_text`.
