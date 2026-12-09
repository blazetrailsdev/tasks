---
title: "lexxy-attachments-system-tests"
status: done
updated: 2026-12-08
rfc: "0262-campfire-port"
cluster: null
packages: ["lexxy"]
deps: []
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11266
claim: "2026-12-08T18:37:07Z"
assignee: "lexxy-remaining-system-tests"
blocked-by: null
closed-reason: null
---

## Context

`vendor/lexxy/v0.9.24/test/system/attachments_test.rb` (10 tests) is unported.
It needs, from `vendor/lexxy/v0.9.24/test/dummy/`:

- `posts/_form.html.erb:1-13`: the `attachment_tag_name` and
  `configure_authenticated_uploads` script blocks. trails' form
  (`packages/lexxy/test/dummy/app/views/posts/_form.html.tse`) already has the
  `attachment_content_type_namespace` block; an inline module script cannot
  resolve a bare specifier under Vite, so it imports
  `/app/javascript/lexxy.js`, a one-line re-export of `@37signals/lexxy`;
- `_form.html.erb:57`: the `authenticated_storage` `direct_upload_url` data arm;
- `config/routes.rb:10-14`: the `authenticated_direct_uploads` route under
  `subdomain: LexxyApp.authenticated_storage_subdomain` (`lib/lexxy_app.rb`),
  and `app/controllers/authenticated_direct_uploads_controller.rb`;
- `application_system_test_case.rb:7`: `Capybara.app_host = "http://lexxy.localhost"`,
  which the `storage.lexxy.localhost` assertion and the `.lexxy.localhost`
  auth cookie (`attachments_test.rb:108-112`) depend on;
- `test_helpers/console_helper.rb`: `allow_console_messages`, and the
  teardown `assert_no_console_messages`, which maps onto Playwright's
  `page.on("console")`. It is included into `ApplicationSystemTestCase`, so
  porting it adds the teardown to every lexxy system test already ported;
- `test/fixtures/files/dummy.pdf` and `note.txt`; "upload previewable
  attachment swaps in the preview" needs a PDF previewer on the host.

`assert_figure_attachment` (block arm) is ported in
`packages/lexxy/test/test-helpers/editor-helper.ts`.

The harness is `packages/lexxy/test/application-system-test-case.ts`; helpers are free functions taking `page` under `packages/lexxy/test/test-helpers/` (trails#11231 and the `lexxy-remaining-system-tests` PR ported `editor-handler`, `editor-helper`, `html-helper`, `toolbar-helper`, `focus-helper`). Each new file needs a `CROSS_PACKAGE_TEST_FILES` row in `packages/parity/lib/test-compare/compare.ts`. Tests run in the `system` Vitest project (`pnpm vitest run --project system <file>`).

## Acceptance criteria

- The 10 tests are ported as
  `packages/lexxy/test/system/attachments.system.test.ts` with the gem's test
  names and pass in the `system` project.
- `ConsoleHelper` is ported and its teardown runs for every lexxy system test.
- `pnpm parity:test --package lexxy` counts the file as matched.
