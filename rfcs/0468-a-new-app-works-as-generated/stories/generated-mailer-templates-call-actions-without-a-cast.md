---
title: "Generated mailer call sites (passwords controller, previews) call the action without a cast"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: ["trailties"]
deps:
  - actionmailer-action-class-methods-are-typed
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11991
claim: "2026-12-28T19:17:29Z"
assignee: "generated-mailer-templates-call-actions-without-a-cast"
blocked-by: null
closed-reason: null
---

## Context

Rails' authentication templates call the mailer action directly on the class:
`PasswordsMailer.reset(user).deliver_later`
(`vendor/rails/v8.0.5.2/railties/lib/rails/generators/rails/authentication/templates/app/controllers/passwords_controller.rb.tt`, the `create` action)
and `PasswordsMailer.reset(User.take)`
(`vendor/rails/v8.0.5.2/railties/lib/rails/generators/test_unit/authentication/templates/test/mailers/previews/passwords_mailer_preview.rb.tt`).

trails#10985 made the generated mailers resolve against the real
`ActionMailer.Base`, but `Base`'s class-level `method_missing`
(`vendor/rails/v8.0.5.2/actionmailer/lib/action_mailer/base.rb:622-628`) is a
Proxy on the static prototype chain (`packages/actionmailer/lib/base.ts`, foot
of the file), so the action name is untyped. Three templates therefore spell a
hand-written cast:

- `packages/trailties/lib/generators/trails/authentication/templates/app/controllers/passwords-controller.ts.tt`:
  `(PasswordsMailer as unknown as Record<string, (user: User) => MessageDelivery>).reset(user).deliverLater()`
- `packages/trailties/lib/generators/test-unit/authentication/templates/test/mailers/previews/passwords-mailer-preview.ts.tt`
- `packages/trailties/lib/generators/test-unit/mailer/templates/preview.ts.tt`

`actionmailer-action-class-methods-are-typed` (RFC 0472) is the story that
gives the class-level action call a static type. This story is the template
half, and depends on it.

## Acceptance criteria

- The three templates call the action as Rails does,
  `PasswordsMailer.reset(user).deliverLater()` /
  `<Name>Mailer.<action>()`, with no `as unknown as Record<...>` cast and no
  `MessageDelivery` type import added only for the cast.
- "the generated app type-checks under --strict"
  (`packages/trailties/test/generators/trails/authentication/authentication-generator.trails.test.ts`)
  still reports no diagnostics, and the authentication and mailer generator
  snapshots are updated.
