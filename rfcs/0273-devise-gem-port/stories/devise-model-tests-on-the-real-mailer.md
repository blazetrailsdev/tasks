---
title: "devise-model-tests-on-the-real-mailer"
status: done
updated: 2026-12-12
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps:
  - devise-mailer
deps-rfc: []
est-loc: null
priority: null
pr: trails#11361
claim: "2026-12-12T11:17:49Z"
assignee: "devise-integration-authenticatable-remaining-tests"
blocked-by: null
closed-reason: null
---

## Context

The model tests ported in `packages/devise/test/models/` run against a
stand-in mailer: `setupMailer` in `packages/devise/test/support/assertions.ts`
seats a plain object on `Devise.Mailer` that records each delivery's
notification name and recipient, because `Devise::Mailer`
(`vendor/devise/v5.0.4/app/mailers/devise/mailer.rb`) is not ported yet
(story `devise-mailer`). `assert_email_sent`
(`vendor/devise/v5.0.4/test/support/assertions.rb:14-19`) reads
`ActionMailer::Base.deliveries`; the port reads the stand-in's `deliveries`.

Four tests assert on a mail body and are parked as `it.skip` under
`// BLOCKED: devise-mailer`:

- `packages/devise/test/models/database-authenticatable.test.ts`: "should
  notify previous email on email change when configured" and "should notify
  email on password change when configured"
  (`vendor/devise/v5.0.4/test/models/database_authenticatable_test.rb:255,265`,
  `assert_match ..., ActionMailer::Base.deliveries.last.body.encoded`).
- `packages/devise/test/models/confirmable.test.ts`: "should send confirmation
  instructions by email after changing email" and "... from nil"
  (`vendor/devise/v5.0.4/test/models/confirmable_test.rb:442,450`,
  `assert_match "new_test@example.com", ActionMailer::Base.deliveries.last.body.encoded`).

## Acceptance criteria

- `setupMailer` is `ActionMailer::Base.deliveries = []`
  (`vendor/devise/v5.0.4/test/support/helpers.rb:6-8`), the stand-in object and
  its `deliveries` array are deleted, and `assertEmailSent` /
  `assertEmailNotSent` read `ActionMailer::Base.deliveries`.
- The four parked tests run with their Rails bodies, body assertion included.
- `pnpm parity:test --package devise --assertions` shows no mismatch for the
  two files.
