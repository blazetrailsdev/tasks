---
title: "lexxy-turbo-stimulus-system-tests"
status: done
updated: 2026-12-08
rfc: "0262-campfire-port"
cluster: null
packages: ["lexxy"]
deps: []
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11266
claim: "2026-12-08T18:37:07Z"
assignee: "lexxy-remaining-system-tests"
blocked-by: null
closed-reason: null
---

## Context

`lexxy-remaining-system-tests` ported the system tests that need no new dummy
JavaScript (46/74 in `pnpm parity:test --package lexxy`). These four files need
the gem dummy's Turbo and Stimulus layer, which is not ported:

- `vendor/lexxy/v0.9.24/test/system/action_text_load_test.rb` (3; "loads via
  turbo when content ends with a table" navigates by Turbo Drive, and the file
  uses `assert_editor_html`'s block arm, already ported, and `assert_equal_html`);
- `system/page_refreshes_test.rb` (1; `turbo_refreshes_with method: :morph`,
  `layouts/application.html.erb:11`, and `redirect_back_or_to`);
- `system/events_test.rb` (3; `events_logger_controller.js` writes
  `[data-event]` rows, `file_acceptance_controller.js` vetoes `lexxy:file-accept`;
  `assert_no_attachment` in `test_helpers/editor_helper.rb:54-56` is unported);
- `system/code_highlighting_test.rb` (3; `code_highlight_controller.js` runs
  Prism on the show page, `vendor/javascript/prismjs.js`).

Dummy pieces to port from `vendor/lexxy/v0.9.24/test/dummy/`:
`app/javascript/application.js` (`@rails/actiontext`, `@hotwired/turbo-rails`,
`controllers`), `app/javascript/controllers/*.js`, and the layout's
`turbo_refreshes_with`, meta and icon tags. trails' dummy
`packages/lexxy/test/dummy/app/javascript/application.js` is served by Vite and
imports only `@37signals/lexxy` today. `@hotwired/turbo-rails`,
`@hotwired/stimulus` and `@rails/actiontext` are already in the workspace
lockfile.

The harness is `packages/lexxy/test/application-system-test-case.ts`; helpers are free functions taking `page` under `packages/lexxy/test/test-helpers/` (trails#11231 and the `lexxy-remaining-system-tests` PR ported `editor-handler`, `editor-helper`, `html-helper`, `toolbar-helper`, `focus-helper`). Each new file needs a `CROSS_PACKAGE_TEST_FILES` row in `packages/parity/lib/test-compare/compare.ts`. Tests run in the `system` Vitest project (`pnpm vitest run --project system <file>`).

## Acceptance criteria

- The 10 tests are ported as `packages/lexxy/test/system/*.system.test.ts` with
  the gem's test names and pass in the `system` project.
- The dummy's `application.js`, Stimulus controllers and layout mirror the gem's.
- `pnpm parity:test --package lexxy` counts the four files as matched.
