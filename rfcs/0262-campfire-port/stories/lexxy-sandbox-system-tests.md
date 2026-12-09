---
title: "lexxy-sandbox-system-tests"
status: done
updated: 2026-12-08
rfc: "0262-campfire-port"
cluster: null
packages: ["lexxy"]
deps: ["lexxy-turbo-stimulus-system-tests", "lexxy-attachments-system-tests"]
deps-rfc: []
est-loc: 1000
priority: null
pr: trails#11266
claim: "2026-12-08T18:37:07Z"
assignee: "lexxy-remaining-system-tests"
blocked-by: null
closed-reason: null
---

## Context

`vendor/lexxy/v0.9.24/test/system/sandbox_test.rb` (2 test declarations; the
first is generated once per `SandboxController::ALLOWED_TEMPLATES` entry) is
unported. It needs, from `vendor/lexxy/v0.9.24/test/dummy/`:

- `config/routes.rb:2,7-9`: `root "sandbox#show"`, `get "sandbox"`,
  `get "sandbox/:template"`, `resources :demo_contents, only: :show`;
- `app/controllers/sandbox_controller.rb`, `demo_contents_controller.rb`;
- `app/views/sandbox/` (`show.html.erb` and eight partials, about 890 lines)
  and `app/assets/stylesheets/sandbox.css`, `dummy.css`;
- Turbo, since the second test navigates between templates through a
  turbo-frame (see `lexxy-turbo-stimulus-system-tests`);
- `test_helpers/console_helper.rb`'s teardown, which is what "loads without
  console errors" asserts (see `lexxy-attachments-system-tests`).

The harness is `packages/lexxy/test/application-system-test-case.ts`; helpers are free functions taking `page` under `packages/lexxy/test/test-helpers/` (trails#11231 and the `lexxy-remaining-system-tests` PR ported `editor-handler`, `editor-helper`, `html-helper`, `toolbar-helper`, `focus-helper`). Each new file needs a `CROSS_PACKAGE_TEST_FILES` row in `packages/parity/lib/test-compare/compare.ts`. Tests run in the `system` Vitest project (`pnpm vitest run --project system <file>`).

## Acceptance criteria

- Both tests are ported as `packages/lexxy/test/system/sandbox.system.test.ts`
  with the gem's test names and pass in the `system` project.
- `pnpm parity:test --package lexxy` counts the file as matched.
