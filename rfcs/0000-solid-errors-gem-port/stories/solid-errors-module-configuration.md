---
title: "Port the SolidErrors module's options, environment fallbacks and without_emails"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-core
packages: ["solid-errors"]
deps: ["solid-errors-package-scaffold-and-parity-enrollment"]
deps-rfc: []
est-loc: 380
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §3. `vendor/solid_errors/v0.9.1/lib/solid_errors.rb:8-81`, less
`migrated?` (`:61-68`) and the URL detection (`:83-106`), which need the
models and routes and land in `solid-errors-migrated-and-url-detection`.

- `:9-27` — seventeen options. `mattr_accessor` for `enabled` (default
  `true`), `connects_to`, `base_controller_class` (default
  `"::ActionController::Base"`), `email_every_occurrence` (default `true`),
  `email_subject` (default a lambda, `:18-21`), `destroy_after`,
  `ignored_errors` (default `[]`), `record_params` and `record_arguments`
  (default `false`); `mattr_writer` only for `username`, `password`,
  `send_emails`, `email_from`, `email_to`, `email_subject_prefix`,
  `url_helper_name` and `url_options`.
- `:32-40` — `username` / `password` memoise `ENV["SOLIDERRORS_USERNAME"]` /
  `ENV["SOLIDERRORS_PASSWORD"]`, else the class variable, in a module ivar.
- `:43-57` — `send_emails`, `email_from`, `email_to`, `email_subject_prefix`
  fall back to their `SOLIDERRORS_*` variable; `send_emails` casts the
  variable with `ActiveModel::Type::Boolean`, and `email_from` defaults to
  `"solid_errors@noreply.com"`.
- `:70-72` — `send_emails?`.
- `:75-81` — `without_emails`, a save / set / `ensure`-restore of
  `ActiveSupport::IsolatedExecutionState[:solid_errors_without_emails]`.

Test: `vendor/solid_errors/v0.9.1/test/solid_errors/email_configuration_test.rb`
(3 tests): "email settings fall back to their environment variables",
"configured email settings win over their environment variables", "email
settings keep their defaults when neither is set".

## Acceptance criteria

- [ ] Each option is a `mattrAccessor` / `mattrWriter` member of the
      `SolidErrors` object, as `packages/devise/lib/devise.ts` declares its
      own, with the gem's default. Option names are camelCase.
- [ ] `username` and `password` keep both stores: the memo
      (`@username ||=`) and the class variable the writer sets. A value
      written after the first read is not seen, as in Ruby; a test pins it.
- [ ] `sendEmails` distinguishes a configured `false` from `nil`
      (`@@send_emails.nil?`): configured `false` wins over
      `SOLIDERRORS_SEND_EMAILS=true`. The cast is `ActiveModel::Type::Boolean`,
      so `"0"`, `"f"`, `"false"` and `"off"` are false and an unset variable
      is `false` through the trailing `|| false`.
- [ ] `emailFrom`, `emailTo` and `emailSubjectPrefix` use Ruby `||`: an empty
      string configured does not fall back.
- [ ] `isSendEmails()` is `send_emails && email_to.present? && !flag`, with
      ActiveSupport's `isPresent`, so an `emailTo` of `" "` is not present.
- [ ] `withoutEmails(block)` restores the previous value in a `finally`, and
      awaits an async block before restoring. It opens the block with
      `IsolatedExecutionState.fork` if a sibling promise could otherwise read
      the flag (the "thread-local block stack forks per async block" rule);
      the PR body says which and why.
- [ ] `emailSubject`'s default takes `{ error, occurrence, reason }` and
      answers `"#{severity_emoji} #{exception_class}"`, with `" (reopened)"`
      when `reason` is `"reopened"`. `reason` is a Ruby Symbol used as data,
      so it is the bare string.
- [ ] `test/solid-errors/email-configuration.test.ts` ports the 3 tests with
      their names unchanged. Its setup reads the class variables
      (`class_variable_get(:"@@#{name}")`); the port reads whatever store
      backs the writer and restores it in teardown.
- [ ] `pnpm parity:api:extra --package solid-errors` lists no new name.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/solid-errors/email-configuration.test.ts
pnpm parity:changed
```
