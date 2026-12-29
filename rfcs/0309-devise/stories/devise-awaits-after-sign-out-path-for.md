---
title: "devise-awaits-after-sign-out-path-for"
status: draft
updated: 2026-12-29
rfc: "0309-devise"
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
closed-reason: null
---

## Context

An app's `afterSignOutPathFor` cannot read the session. `session.get` is async (`packages/actionpack/lib/action-dispatch/request/session.ts:160`), but the hook is typed `string` and its result is not awaited, so an async override hands `redirectTo` a promise. `afterSignInPathFor` is already async and awaited.

- Rails: `vendor/devise/v5.0.4/app/controllers/devise/sessions_controller.rb:80` calls `after_sign_out_path_for(resource_name)`. `vendor/omniauth-saml/v2.2.5/README.md:234-240` overrides it with a method that reads `session['saml_uid']`.
- trails: `packages/devise/lib/controllers/helpers.ts:39` (the type), `:256` (the method) and `:279` (a caller); `packages/devise/lib/app/controllers/devise/sessions-controller.ts:107`; `packages/devise/lib/app/controllers/devise/registrations-controller.ts:110`.
- `examples/devise-gallery/providers/saml-sessions-controller.ts` works around it: `destroy` reads the session first, and the hook reads fields.

## Acceptance criteria

- [ ] `afterSignOutPathFor` may return a promise, and all three callers await it.
- [ ] A test overrides it with a method that awaits `session.get`, and checks the redirect.
- [ ] The gallery's SAML sessions controller reads the session in the hook, as the gem's README does.
