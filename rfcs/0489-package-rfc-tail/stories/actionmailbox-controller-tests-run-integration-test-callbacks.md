---
title: "actionmailbox controller tests run IntegrationTest setup/teardown callbacks"
status: in-progress
updated: 2027-01-01
rfc: "0489-package-rfc-tail"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12189
claim: "2027-01-01T21:21:51Z"
assignee: "actionmailbox-controller-tests-run-integration-test-callbacks"
blocked-by: null
closed-reason: null
---

## Context

Rails sets `RAILS_INBOUND_EMAIL_PASSWORD` in an `ActionDispatch::IntegrationTest` setup/teardown pair (`vendor/rails/v8.1.4.1/actionmailbox/test/test_helper.rb:29-37`). trails' `packages/actionmailbox/test/test-helper.ts` does it in a file-level vitest `beforeEach`/`afterEach` instead, so it covers every test in a file that imports the helper. That is because the controller tests (`test/controllers/ingresses/{postmark,relay,sendgrid,mailgun,mandrill}/inbound-emails-controller.test.ts`, `test/controllers/trails/action-mailbox/inbound-emails-controller.test.ts`) build `new IntegrationTest(currentTestName)` without running its callbacks. Calling `t.beforeSetup()` / `t.afterTeardown()` there raises `NameError: undefined method '<describe> > <test name>'`, because the constructor's name argument is read as a method name. actiontext's `integration/job-render.test.ts` passes a method name instead.

## Acceptance criteria

- [ ] The six controller tests run IntegrationTest's setup/teardown callbacks (`beforeSetup` / `afterTeardown`).
- [ ] The password hook is `IntegrationTest.setup` / `.teardown` in test-helper.ts, as at `test_helper.rb:29-37`, and the file-level vitest hooks are removed.
- [ ] Mailgun and Mandrill key setup and restore move into their test classes' setup/teardown (`mailgun/inbound_emails_controller_test.rb:6-14`, `mandrill/...:6-15`).
