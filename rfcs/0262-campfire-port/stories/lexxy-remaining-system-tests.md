---
title: "lexxy-remaining-system-tests"
status: in-progress
updated: 2026-12-08
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11266
claim: "2026-12-08T18:04:31Z"
assignee: "lexxy-remaining-system-tests"
blocked-by: null
closed-reason: null
---

## Context

The `lexxy-system-tests` PR (trails#11231) laid the browser harness for lexxy's
system tests: `packages/lexxy/test/application-system-test-case.ts`, the
dummy's posts and people controllers and views, a Vite-served
`app/javascript/application.js` (`@37signals/lexxy` and its stylesheet), and
partial ports of the gem's `test/test_helpers/editor_handler.rb`,
`editor_helper.rb` and `html_helper.rb` under `packages/lexxy/test/test-helpers/`.
It ported `form_test.rb`, `editor_to_string_test.rb`,
`editor_empty_blank_test.rb` and `empty_status_test.rb`, so
`pnpm parity:test --package lexxy` reads 21/74.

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

- `app/javascript/application.js`'s `import "@rails/actiontext"`, Turbo
  (`@hotwired/turbo-rails`) and the Stimulus controllers in
  `app/javascript/controllers/` (`events_logger`, `file_acceptance`,
  `code_highlight`, `history`, `lexxy_output`);
- the layout's `turbo_refreshes_with`, meta and icon tags, and the
  `dummy.css` / `sandbox.css` stylesheets;
- `config/routes.rb`'s `root "sandbox#show"`, the `sandbox` and
  `demo_contents` routes, `mount Lexxy::Engine => "/lexxy"`, and the
  subdomain-constrained `authenticated_direct_uploads` route, with their
  controllers and views (`groups`, `sandbox`, `trix_posts`, `demo_contents`,
  `authenticated_direct_uploads_controller.rb`);
- `posts/_form.html.erb`'s remaining arms: the `group:` prompt, the
  `attachment_tag_name`, `configure_authenticated_uploads`,
  `attachment_content_type_namespace` and `add-block-spacing` script blocks
  (`:1-28`), and the `authenticated_storage` `direct_upload_url` data arm.

And the test helpers' unported parts:

- `editor_helper.rb`: `assert_toolbar_button_focused`, `assert_editor_html`'s
  block arm, `assert_figure_attachment` (inlined into
  `assertImageFigureAttachment` today), `assert_not_image_figure_attachment`,
  `assert_no_attachment`, `assert_no_mention_attachments` and the table
  helpers (`click_table_handler_button`, `open_table_row_menu`,
  `open_table_column_menu`, `assert_editor_table_structure`,
  `assert_table_structure`);
- `editor_handler.rb`: `within_contents`;
- `html_helper.rb`: `assert_equal_html`;
- `toolbar_helper.rb`, `trix_helper.rb`, `focus_helper.rb` and
  `console_helper.rb`, unported. `ConsoleHelper`'s teardown assertion maps
  onto Playwright's `page.on("console")`.

Each new file needs a `CROSS_PACKAGE_TEST_FILES` row in
`packages/parity/lib/test-compare/compare.ts`, as the first four have.
Assertion helpers are free functions taking `page`, so the assertion comparer
counts the bare `assert*` callee. The tests run in the `system` Vitest
project (the `System Tests (chromium)` CI job), not the AR lanes.

## Acceptance criteria

- The 53 tests are ported under `packages/lexxy/test/system/` as
  `*.system.test.ts`, with the gem's test names, and pass in the `system`
  Vitest project.
- `pnpm parity:test --package lexxy` reads 74/74 with no assertion-count or
  assertion-kind mismatches.
