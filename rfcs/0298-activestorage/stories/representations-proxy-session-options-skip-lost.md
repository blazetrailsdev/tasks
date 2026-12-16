---
title: "representations-proxy-session-options-skip-lost"
status: closed
updated: 2026-12-16
rfc: "0298-activestorage"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "FALSIFIED: the test drove the bare route set instead of the application, so no session middleware ran and Request#flash's default_session replaced the options; trails#11486 routes the test through the app and the test passes."
---

## Context

`ActiveStorage::DisableSession` (`vendor/rails/v8.1.4.1/activestorage/app/controllers/concerns/active_storage/disable_session.rb:7-10`)
sets `request.session_options[:skip] = true` in a `before_action`. Rails' test
"sessions are disabled" (`vendor/rails/v8.1.4.1/activestorage/test/controllers/representations/proxy_controller_test.rb:68-76`)
reads it back off the integration session's `request`.

In trails the before_action runs on `ActiveStorage::Representations::ProxyController`
(`packages/activestorage/lib/app/controllers/concerns/active-storage/disable-session.ts`) and the
controller's `request.sessionOptions` holds `skip: true`, but after the request
`t.request.env["rack.session.options"]` in the integration test is a different, fresh
`Session::Options` (`{ by: null, delegate: { id: null } }`), so the assertion reads `undefined`.
The same test on `Blobs::ProxyController` (`proxy_controller_test.rb:170-174`) passes, so something in
the representations path (its `set_representation` before_action processes a variant first) replaces the
env's session options, or hands the integration session a different env.

The TS test is parked as `it.skip` in `packages/activestorage/test/controllers/representations/proxy-controller.test.ts`.

## Acceptance criteria

- Find where the representations proxy request's `rack.session.options` is replaced (actionpack integration
  session, session middleware, or Live response env handling) and fix it at that site, citing the Rails code.
- Unskip "sessions are disabled" in `ActiveStorage::Representations::ProxyControllerWithVariantsTest`; it passes.
