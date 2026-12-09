---
title: "Port the email notifications tests"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-mailer
packages: ["solid-errors"]
deps: ["solid-errors-error-mailer"]
deps-rfc: []
est-loc: 160
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §9. The code is the `send_email` callback and its condition
(`vendor/solid_errors/v0.9.1/app/models/solid_errors/occurrence.rb:11`),
ported by `solid-errors-error-mailer`.

Test: `vendor/solid_errors/v0.9.1/test/solid_errors/email_notifications_test.rb`
(4), with `include ActionMailer::TestHelper`: "every occurrence is emailed by
default", "a new error is emailed when only new and reopened errors are", "a
repeat of an unresolved error is not emailed when only new and reopened
errors are", "a resolved error that occurs again is emailed when only new and
reopened errors are".

`setup` turns `send_emails` on with an `email_to`; `teardown` restores three
settings (`:6-15`).

## Acceptance criteria

- [ ] `test/solid-errors/email-notifications.test.ts` ports the 4 tests under
      their names, including `ActionMailer::TestHelper` the way trails' tests
      include it, with `report_raised_error` file-local.
- [ ] `assert_enqueued_emails(1) { … }` and `assert_no_enqueued_emails { … }`
      take an async block and are awaited
      (`packages/actionmailer/lib/test-helper.ts:43`, `:80`).
- [ ] The emails are enqueued from an `after_create_commit` callback inside
      the test's transaction; the count is observed when the block returns.
      If the commit callback does not fire inside a transactional test, the
      gap is the one `solid-errors-notifications-test` names, and is not
      worked around here.
- [ ] The dummy app's queue adapter is the test adapter, so nothing is
      delivered.
- [ ] No source file changes.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/solid-errors/email-notifications.test.ts
pnpm parity:test
```
