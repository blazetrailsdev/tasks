---
title: "test-help-loads-test-cases-before-app-before-setup-modules"
status: in-progress
updated: 2026-12-30
rfc: "0470-app-testing"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12070
claim: "2026-12-30T15:15:32Z"
assignee: "action-mailer-integration-test-hook-loads-test-helper"
blocked-by: null
closed-reason: null
---

## Context

`vendor/rails/v8.1.4.1/railties/lib/rails/test_help.rb:15-47` registers its load hooks and loads neither `ActiveJob::TestCase` nor `ActionMailer::TestCase`. Ruby autoloads each when a test first names it, after the app's `test_helper` has finished its own includes into `ActiveSupport::TestCase`.

`packages/trailties/lib/test-help.ts` awaits `active_job/test_case` and `action_mailer/test_case` at its end. A copied module method's `super` is fixed at include time (`CLAUDE.md`, "A module's `initialize` is inlined into the constructor", RFC 0266 question 3), so a `before_setup` module the app includes into `ActiveSupport::TestCase` after `test_help` is not reached by either class's `super`.

trails#11389 (35a9fd0bc8) added the `active_job/test_case` load. Before it, a test imported `@blazetrails/activejob/test-case` after the app's includes and did see them, so this is a regression for `ActiveJob::TestCase`. For `ActionMailer::TestCase` the limit is older. trails#11401 moved both loads after `TestFixtures` is included and left this part. Found in review of trails#11401, from reading; not reproduced.

Generated job tests need `ActiveJob.TestCase` seated, so the load cannot simply be dropped. One option is for the job and mailer test templates to import the test case themselves.

## Acceptance criteria

- A `beforeSetup` module included into `ActiveSupport::TestCase` by an app's `test_helper` after `test-help` runs in an `ActiveJob::TestCase` subclass and in an `ActionMailer::TestCase` subclass, with a test that fails on the current order.
- Generated job and mailer tests still resolve `ActiveJob.TestCase` and `ActionMailer.TestCase`.
- Both classes still load the app's fixtures (`packages/trailties/test/boot-app-test-help.trails.test.ts`).
