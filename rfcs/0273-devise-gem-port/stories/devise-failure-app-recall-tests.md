---
title: "devise-failure-app-recall-tests"
status: in-progress
updated: 2026-12-11
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps:
  - devise-views-and-helper
  - devise-registrations-passwords-confirmations-unlocks-controllers
deps-rfc: []
est-loc: null
priority: null
pr: trails#11348
claim: "2026-12-11T13:11:35Z"
assignee: "devise-failure-app-recall-tests"
blocked-by: null
closed-reason: null
---

## Context

`Devise::FailureApp#recall` is ported (`packages/devise/lib/failure-app.ts`,
from `vendor/devise/v5.0.4/lib/devise/failure_app.rb:59-82`) and
`packages/devise/test/failure-app.test.ts` covers every case of
`vendor/devise/v5.0.4/test/failure_app_test.rb` except the `'With recall'`
context (`:363-473`). Those seven tests call `devise/sessions#new` and assert
on the rendered `<h2>Log in</h2>` view
(`vendor/devise/v5.0.4/app/views/devise/sessions/new.html.erb`), and the
`redirect_status` case recalls `devise/registrations#cancel`. Neither the
views (`devise-views-and-helper`) nor `RegistrationsController`
(`devise-registrations-passwords-confirmations-unlocks-controllers`) are ported.
The `else` arm at `:442-466` (responders without `error_status=`) is not
taken: our responders port defines `errorStatus`.

## Acceptance criteria

- Port the `With recall` context's tests into `failure-app.test.ts`, names
  verbatim, using `stub_everything` as a plain warden object.
- `respects the configured responder error_status/redirect_status` tests pass
  through `Devise.responder`'s `errorStatus` / `redirectStatus`.
- The relative-url-root recall test asserts `SCRIPT_NAME` / `PATH_INFO`.
