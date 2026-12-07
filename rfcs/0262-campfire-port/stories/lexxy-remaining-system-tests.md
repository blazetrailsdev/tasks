---
title: "lexxy-remaining-system-tests"
status: draft
updated: 2026-12-07
rfc: "0262-campfire-port"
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

The `lexxy-system-tests` PR laid the browser harness for lexxy's system tests:
`packages/lexxy/test/application-system-test-case.ts`, the dummy's posts and
people controllers and views, a Vite-served `app/javascript/application.js`
(`@37signals/lexxy` and its stylesheet), and ports of the gem's
`test/test_helpers/editor_handler.rb`, `editor_helper.rb` and `html_helper.rb`
under `packages/lexxy/test/test-helpers/`. It ported `form_test.rb`,
`editor_to_string_test.rb`, `editor_empty_blank_test.rb` and
`empty_status_test.rb`, so `pnpm parity:test --package lexxy` reads 21/74.

The remaining 53 tests are in `vendor/lexxy/v0.9.24/test/system/`:
`action_text_load_test.rb` (3), `attachments_test.rb` (10),
`code_highlighting_test.rb` (3), `color_highlighter_test.rb` (2),
`events_test.rb` (3), `gallery_test.rb` (1), `mention_round_trip_test.rb` (1),
`ordered_list_numbering_test.rb` (1), `page_refreshes_test.rb` (1),
`paste_with_styles_test.rb` (1), `prompts_test.rb` (16), `sandbox_test.rb` (2),
`tables_test.rb` (1), `trix/from_lexxy_to_trix_test.rb` (3),
`trix/from_trix_to_lexxy_test.rb` (3) and `upload_focus_test.rb` (2).

They still need these pieces of the gem's dummy
(`vendor/lexxy/v0.9.24/test/dummy/`):

- the Stimulus controllers in `app/javascript/controllers/`
  (`events_logger`, `file_acceptance`, `code_highlight`, ...) and Turbo, as
  `app/javascript/application.js` imports them;
- `groups`, `sandbox`, `trix_posts` and `demo_contents` controllers and views,
  the remaining prompts in `posts/_form.html.erb` (triggers `3`, `group:`,
  `person:`), the `toolbar_external`, `attachment_tag_name` and
  `authenticated_uploads` arms, and `authenticated_direct_uploads_controller.rb`
  with its subdomain route;
- the `test_helpers` not yet ported: `toolbar_helper.rb`, `trix_helper.rb`,
  `focus_helper.rb` and `console_helper.rb`. `ConsoleHelper` maps onto
  Playwright's `page.on("console")`.

Each new file needs a `CROSS_PACKAGE_TEST_FILES` row in
`packages/parity/lib/test-compare/compare.ts`, as the first four have. Assertion
helpers are free functions taking `page`, so the assertion comparer counts the
bare `assert*` callee.

## Acceptance criteria

- The 53 tests are ported under `packages/lexxy/test/system/` as
  `*.system.test.ts`, with the gem's test names, and pass in the `system`
  Vitest project.
- `pnpm parity:test --package lexxy` reads 74/74 with no assertion-count or
  assertion-kind mismatches.
