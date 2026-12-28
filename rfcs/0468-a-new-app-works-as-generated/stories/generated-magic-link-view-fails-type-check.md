---
title: "devise-passwordless: the magic-link view its generator writes passes the type check"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11991
claim: "2026-12-28T19:17:26Z"
assignee: "generated-magic-link-view-fails-type-check"
blocked-by: null
closed-reason: null
---

## Context

`bin/trails generate devise:passwordless:install` writes
`app/views/devise/mailer/magic-link.html.tse`
(`packages/devise-passwordless/lib/generators/devise/passwordless/install-generator.ts`, from
`vendor/devise-passwordless/v1.1.0/lib/generators/devise/passwordless/install_generator.rb`).
With type checking on, `bin/trails build` rejects that view as written:

- `Devise.passwordlessLoginWithin` does not exist on the `Devise` constant a view sees. A view's
  constants are typed by `TopLevelConstants`, whose `Devise` is
  `{ Models: { Confirmable?; DatabaseAuthenticatable? } }`
  (`packages/activerecord/lib/base.ts:2324`), and may be undefined.
- `this.resource`, `this.scopeName`, `this.token` and `this.rememberMe`, which the mailer sets, do
  not exist on `View`.
- `magicLinkUrl` has no type.

The Devise gallery works around all three in `examples/devise-gallery/config/devise-helpers.ts`
(trails#11916). `devise-view-helpers-untyped-in-app-views` covers Devise's own views and helpers, not
these.

## Acceptance criteria

- The view the generator writes, unchanged, passes `bin/trails build` with type checking, in an app
  with no declarations of its own for it.
- `Devise` in a view has the type of `@blazetrails/devise`'s `Devise`, plugin settings included.
- A test in `packages/devise-passwordless` type-checks the generated view, and fails without the
  change.
- `examples/devise-gallery/config/devise-helpers.ts` no longer declares `Devise`, `scopeName`,
  `token`, `rememberMe` or `magicLinkUrl`.
