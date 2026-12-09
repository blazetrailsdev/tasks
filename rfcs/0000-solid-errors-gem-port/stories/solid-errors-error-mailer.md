---
title: "Port SolidErrors::ErrorMailer and the occurrence's send_email callback"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-mailer
packages: ["solid-errors"]
deps: ["solid-errors-migrated-and-url-detection"]
deps-rfc: []
est-loc: 340
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §9.

- `vendor/solid_errors/v0.9.1/app/mailers/solid_errors/error_mailer.rb:1-43`:
  - `:3` — `class ErrorMailer < (defined?(ActionMailer::Base) ?
ActionMailer::Base : Object)`.
  - `:4-13` — inside `if defined?(ActionMailer::Base)`:
    `rescue_from StandardError` whose block reports the exception inside
    `SolidErrors.without_emails` with `handled: true, source:
"solid_errors.error_mailer"`; and `helper_method :occurrence_url`.
  - `:17-32` — `error_occurred(occurrence, reason = nil)`: raise when
    ActionMailer is not defined; set `@occurrence` and `@error`; build the
    subject with `SolidErrors.email_subject.call(error:, occurrence:, reason:
reason&.to_sym)`; when `email_subject_prefix.present?`, `[prefix,
subject].join(" ").squish!`; `mail(subject:, from:, to:)`.
  - `:37-41` — private `occurrence_url`:
    `public_send(SolidErrors.url_helper_name).error_url(@error,
**SolidErrors.url_options, anchor: "occurrence_#{@occurrence.id}")`,
    rescuing `ArgumentError, NoMethodError,
ActionController::UrlGenerationError` to `nil`.
- `vendor/solid_errors/v0.9.1/app/models/solid_errors/occurrence.rb:11` and
  `:37-40` — `after_create_commit :send_email, if: -> {
SolidErrors.send_emails? && (SolidErrors.email_every_occurrence ||
opens_error) }`, and `send_email`, which calls
  `ErrorMailer.error_occurred(self, opens_error).deliver_later`.

The mailer's templates land in `solid-errors-error-mailer-views` and its
tests in `solid-errors-error-mailer-test`.

## Acceptance criteria

- [ ] The superclass is chosen when the module is evaluated, from
      `TopLevel.ActionMailer?.Base`, so the file loads only through the
      engine's autoloading and `@blazetrails/actionmailer` stays an optional
      peer (RFC §1, §4). With ActionMailer absent the class extends `Object`
      and `errorOccurred` raises the gem's message.
- [ ] The `rescue_from` handler awaits `Trails.error.report(...)` inside
      `SolidErrors.withoutEmails`, so the occurrence it creates sees the flag
      and enqueues no email. This is the loop the gem's comment (`:5`)
      describes; the test for it is in `solid-errors-error-mailer-test`.
- [ ] `reason&.to_sym` becomes the bare string or `null`; the subject
      function receives `{ error, occurrence, reason }`.
- [ ] The prefix join uses `squish`, collapsing internal whitespace, and is
      skipped when the prefix is blank.
- [ ] `occurrence_url` dispatches on `SolidErrors.urlHelperName`, a name
      detected from the app's routes at run time, so it is a computed-name
      `rbFSend` on the mailer; it then calls `errorUrl` on the route proxy
      directly. The three rescued classes are ported as three, and any other
      error propagates.
- [ ] `helper_method :occurrence_url` makes it callable from both templates.
- [ ] `Occurrence` gains `send_email` as its first `after_create_commit`,
      ahead of `publish_events`, with the gem's condition: Ruby truthiness
      on `email_every_occurrence || opens_error`.
- [ ] `send_email` awaits `deliverLater()`. The arguments are the occurrence
      and `opens_error`; the occurrence is serialized as a GlobalID and the
      reason as a Symbol, and the PR body says how the reason round-trips
      through trails' ActiveJob serialization so the job-side
      `errorOccurred` receives the same value.
- [ ] With ActionMailer absent and `send_emails` false, creating an
      occurrence does not reference the mailer at all.
- [ ] A `.trails.test.ts` covers the subject with and without a prefix and a
      reason, and `occurrence_url` answering `null` with no mailer host.
      Rendering is not asserted until the views land.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/error-mailer.trails.test.ts
pnpm parity:changed
```
