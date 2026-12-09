---
title: "Port the error mailer tests"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-mailer
packages: ["solid-errors"]
deps: ["solid-errors-error-mailer-views"]
deps-rfc: []
est-loc: 420
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §9. The code is ported by `solid-errors-error-mailer` and
`solid-errors-error-mailer-views`.

Test: `vendor/solid_errors/v0.9.1/test/mailers/solid_errors/error_mailer_test.rb`
(10), an `ActionMailer::TestCase`:

- "the error email renders its html part"
- "the error email leaves out the dashboard stylesheet"
- "the error email links to the occurrence when the app has a mailer host"
- "the subject says when an error was reopened"
- "the subject can be built by the app, before the prefix"
- "an app sending the email for its own event gets its reason in the subject
  proc"
- "a reopened error is emailed as reopened"
- "the error email links with configured url options"
- "a failed delivery is recorded without sending another email"
- "emails resume for the next error after a failed delivery"

File-level setup: `DeliveryFailed = Class.new(StandardError)`;
`DEFAULT_EMAIL_SUBJECT = SolidErrors.email_subject`; a `FailingDelivery`
class whose `deliver!` raises `DeliveryFailed, "535 authentication failed"`;
and `ActionMailer::Base.add_delivery_method :failing, FailingDelivery`
(`:4-16`). Helpers: `report_raised_error`, `with_emails`,
`with_failing_delivery` (`:133-154`).

## Acceptance criteria

- [ ] `test/mailers/solid-errors/error-mailer.test.ts` ports every test under
      its name on trails' `ActionMailer::TestCase`, with the three helpers
      and the two classes file-local under their Ruby names.
- [ ] The subject tests expect `"⚠️ StandardError"`: `report` defaults to
      `handled: true`, so severity is `warning`. The emoji is the two-code-point
      sequence the gem has (`U+26A0 U+FE0F`), compared exactly.
- [ ] "the subject can be built by the app, before the prefix" passes a
      function that records its argument and calls
      `occurrences.where(id: ..occurrence.id).count.ordinalize`: an endless-
      start inclusive range and `ordinalize`. The recorded argument equals
      `{error: occurrence.error, occurrence: occurrence, reason: :created}`
      with record equality.
- [ ] The two URL tests expect
      `http://errors.example.com/solid_errors/<error_id>#occurrence_<id>` and
      the `https://admin.example.com/…` form: the mount path, the error id as
      the path segment and the anchor. They set and restore
      `ActionMailer::Base.default_url_options` and `SolidErrors.url_options`.
- [ ] "a reopened error is emailed as reopened" uses
      `assert_enqueued_email_with` with an `args:` function
      (`args.last == :reopened`); trails'
      `assertEnqueuedEmailWith` (`packages/actionmailer/lib/test-helper.ts:48`)
      accepts a function there, or the gap is filed against actionmailer.
- [ ] The two failed-delivery tests run the enqueued job with
      `perform_enqueued_jobs`; the delivery raises, the mailer's
      `rescue_from` records a `DeliveryFailed` error, and
      `assert_no_enqueued_emails` proves no second email was queued. The
      second test proves the `without_emails` flag was restored.
- [ ] `SolidErrors::Error.exists?(exception_class: DeliveryFailed.name)`
      needs the test-local class to have a name; it is given one the way
      trails' tests name a `Class.new` (the Ruby name is
      `SolidErrors::ErrorMailerTest::DeliveryFailed`), and the assertion
      compares against whatever `rbModName` answers for it.
- [ ] No source file changes. A failure is fixed in the owning story's file.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/mailers/solid-errors/error-mailer.test.ts
pnpm parity:test
```
