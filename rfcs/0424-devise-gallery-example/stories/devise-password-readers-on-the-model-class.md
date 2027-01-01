---
title: "password reads as null on a model with magic links"
status: in-progress
updated: 2027-01-01
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["devise", "devise-passwordless", "devise-two-factor"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12173
claim: "2027-01-01T17:34:19Z"
assignee: "devise-password-readers-on-the-model-class"
blocked-by: null
closed-reason: null
---

## Context

On a model with a password module and `magicLinkAuthenticatable`, `password` always reads as `null`.

Devise defines the reader on the model class, with `attr_reader :password, :current_password` and
`attr_accessor :password_confirmation` inside `included do`
(`vendor/devise/v5.0.4/lib/devise/models/database_authenticatable.rb:38-39`). No module included later
can hide it. We define the accessors on the module's prototype
(`packages/devise/lib/models/database-authenticatable.ts:79-115`). devise-passwordless then defines its
own `password`, which returns `null`
(`packages/devise-passwordless/lib/models/magic-link-authenticatable.ts:88-94`, from
`vendor/devise-passwordless/v1.1.0/lib/devise/models/magic_link_authenticatable.rb:21-30`). It is
included later, so it wins.

The `devise-plugins` audit of 2027-01-01 ran both sides:

- A password reset back to an archived password is accepted. Ruby refuses it.
- An app that restores `isPasswordRequired` gets "Password can't be blank" for every password, so resets
  and invitations stop working. The same override works in Ruby.

Copying the accessor onto the model fixed both.

Ruby has a related problem that is upstream's: devise-passwordless always defines `password_required?`
as `false` (`magic_link_authenticatable.rb:15-19`), so one-letter passwords pass. That is faithful here
and is not part of this story.

## Acceptance criteria

- [ ] `password`, `currentPassword` and `passwordConfirmation` are defined on the model class when
      `databaseAuthenticatable` is included, as `included do` does.
- [ ] `password=` stays on the module, as in Ruby, and an app's own `password` reader or writer on the
      model still wins.
- [ ] With `magicLinkAuthenticatable` and `twoFactorAuthenticatable` or `databaseAuthenticatable` on one
      model, `password` returns what was assigned. A reset to an archived password is refused.
- [ ] A model with only `magicLinkAuthenticatable` still reads `null`.
- [ ] Every other accessor that the Devise packages' Ruby defines inside `included do` is checked, such as
      `otp_attempt` (`vendor/devise-two-factor/v6.4.1/lib/devise_two_factor/models/two_factor_authenticatable.rb:11`).
      Those a later module could hide are converged too.
- [ ] The new tests fail on the code before the fix.
