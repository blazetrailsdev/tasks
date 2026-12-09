---
title: "lexxy-trix-system-tests"
status: done
updated: 2026-12-08
rfc: "0262-campfire-port"
cluster: null
packages: ["lexxy"]
deps: ["lexxy-attachments-system-tests"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11266
claim: "2026-12-08T18:37:07Z"
assignee: "lexxy-remaining-system-tests"
blocked-by: null
closed-reason: null
---

## Context

`vendor/lexxy/v0.9.24/test/system/trix/from_lexxy_to_trix_test.rb` (3) and
`trix/from_trix_to_lexxy_test.rb` (3) are unported. They need, from
`vendor/lexxy/v0.9.24/test/dummy/`:

- `app/controllers/trix_posts_controller.rb` and `app/views/trix_posts/`
  (`resources :trix_posts` is already in trails' `config/routes.ts`, and
  `posts/edit.html.tse` already links `editTrixPostPath`);
- `app/helpers/application_helper.rb`'s `to_trix_html`. Vendored Rails 8.0.5.2
  has no `ActionText::Editor`, so only its `content.to_trix_html` arm applies
  (the `lexxy_editor.rb` row in `packages/lexxy/parity.config.ts`);
- `app/javascript/application.js`'s `import "@rails/actiontext"` and Trix
  (both in the workspace lockfile);
- `test_helpers/trix_helper.rb` (`fill_trix_editor`, `upload_trix_file`),
  unported;
- `test_helpers/console_helper.rb`'s `allow_console_messages`, called in both
  files' `setup` (see `lexxy-attachments-system-tests`).

The harness is `packages/lexxy/test/application-system-test-case.ts`; helpers are free functions taking `page` under `packages/lexxy/test/test-helpers/` (trails#11231 and the `lexxy-remaining-system-tests` PR ported `editor-handler`, `editor-helper`, `html-helper`, `toolbar-helper`, `focus-helper`). Each new file needs a `CROSS_PACKAGE_TEST_FILES` row in `packages/parity/lib/test-compare/compare.ts`. Tests run in the `system` Vitest project (`pnpm vitest run --project system <file>`).

## Acceptance criteria

- The 6 tests are ported under `packages/lexxy/test/system/trix/` as
  `*.system.test.ts` with the gem's test names and pass in the `system` project.
- `pnpm parity:test --package lexxy` reads 74/74 once this and its three
  sibling stories land.
