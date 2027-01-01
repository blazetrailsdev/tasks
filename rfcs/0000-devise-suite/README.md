---
rfc: "0000-devise-suite"
title: "@blazetrails/devise-suite: a boot check, a second-factor guard and a generator for apps that combine Devise plugins"
status: draft
created: 2027-01-01
updated: 2027-01-01
owner: "@deanmarano"
packages:
  - devise-suite
  - website
clusters:
  - check
  - guard
  - setup
related-rfcs:
  - "0424-devise-gallery-example"
  - "0480-devise-webauthn-gem-port"
  - "0419-devise-two-factor-gem-port"
  - "0388-devise-passwordless-gem-port"
  - "0389-devise-security-gem-port"
  - "0387-devise-invitable-gem-port"
---

<!-- Unnumbered until merge: scripts/finalize-rfc.mjs swaps 0000 for the number. -->

# RFC — A package for combining Devise plugins safely

## Summary

Add `@blazetrails/devise-suite`, a small opt-in package for an app that puts several Devise plugins on one model. It has three parts:

1. **A check at boot** that reads each model's modules and stops the app on combinations known to be unsafe.
2. **A guard** that asks for the user's second factor after any way in.
3. **A generator** that writes the model, config and sign-in page into the app.

It is not a port: no gem does this. The ported packages do not change because of it.

## Motivation

The `devise-plugins` audit of 2027-01-01 put modules from every plugin on one model. It ran 9 ways in against 8 account states, in Ruby with the real gems and in trails. Everything boots and works, but the result is not safe without app code. Each of these was run on both sides, and is upstream's own behavior:

| What happens                                                                                           | Why                                                                                                                                                               |
| ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A magic link, OmniAuth, accepting an invitation and a password reset sign in without the second factor | Each two-factor gem checks inside its own password strategy                                                                                                       |
| Listing `databaseAuthenticatable` with `twoFactorAuthenticatable` turns codes off                      | The plain password strategy still succeeds. The devise-two-factor README warns about it, but the devise-webauthn README's example lists `databaseAuthenticatable` |
| With magic links, a one-letter password passes, and an invitation can be accepted with no password     | devise-passwordless always defines `password_required?` as `false` (`vendor/devise-passwordless/v1.1.0/lib/devise/models/magic_link_authenticatable.rb:15-19`)    |
| OmniAuth skips password expiry unless the callback passes an event                                     | devise-security marks the session in `after_authentication` (`vendor/devise-security/v0.18.0/lib/devise-security/hooks/password_expirable.rb:5`)                  |

None of them raises or logs anything. The gems' own READMEs warn about the second row and about the password reset. The audit found nothing in them about the rest, and devise-passwordless's says the opposite of the third row: "all password validations will still run".

**Why not a lint rule for import order?** In trails, a wrong order does not stop the app or open a hole. The one effect found was which gem's sign-in page wins. The problems above come from modules and config, which a rule over import lines cannot see.

## Design

### 1. The check

It runs at the end of boot and reads `Devise.mappings`, where every `deviseFor` names its modules. Reading it draws the routes if they are not drawn yet (`packages/devise/lib/devise.ts:323-326`). Without that, an app in development draws them on the first request (`packages/trailties/lib/application/finisher.ts:283`), and the check would be late. The cost is that such an app no longer puts off drawing its routes. Each rule yields an error or a warning.

| Rule                                                                                                            | Level   |
| --------------------------------------------------------------------------------------------------------------- | ------- |
| `databaseAuthenticatable` with `twoFactorAuthenticatable`                                                       | error   |
| `magicLinkAuthenticatable` with a password module, and `isPasswordRequired` still returns devise-passwordless's | error   |
| A second-factor module and a way in that skips it, with no guard on that scope                                  | error   |
| `validatable` with `secureValidatable`                                                                          | warning |
| Two code strategies with `lockable`: each bad sign-in counts twice                                              | warning |
| Code strategies ahead of the magic link strategy with `lockable`: a link can lock the account                   | warning |

- **An error stops the boot in every environment**, and names the model, the modules and the fix.
- **`trails generate` and `trails destroy` are the exception.** There an error is printed and the boot goes on, since the install generator is how an app fixes one. It reads the same mappings.
- **The ways in that the guard rule reads** are `magicLinkAuthenticatable`, `omniauthable`, `invitable`, and `recoverable` with `signInAfterResetPassword` on. Turning the guard on for the scope satisfies the rule for all four.
- **An app can accept a rule by name for one scope**, in config. There is no switch for all of them.
- **The check must not guess.** A rule fires only on what it can read. OmniAuth callbacks are the app's own code, so the missing event is in the README and the generated controller, not in a rule.

### 2. The guard

A Warden `prependAfterSetUser` hook, turned on per scope. It runs before every other hook, so a sign-in it stops has no side effects: it does not end another session or set a cookie.

- It asks the record `isSecondFactorRequired()`. The default is true with codes on or a key registered.
- It lets in the strategies that proved a second factor, and a passkey, which needs user verification.
- It lets in remember-me cookies, since one is set only after a sign-in the guard allowed. Two kinds of older cookie break that, and clearing `remember_created_at` ends both, since `Rememberable` then refuses every earlier cookie:
  - **Set before the user turned on a second factor.** The guard clears it when `otp_required_for_login` becomes true, and when a `webauthn_credentials` row is created, in the same transaction. An app with its own `isSecondFactorRequired()` calls a method the package adds to the model, at the point where its answer becomes true.
  - **Set before the app had the guard**, such as after a magic link. The app clears the column for the whole scope once, after every process runs the guard. A migration is too early: old processes can still set a cookie. Those users sign in again.
- It acts when a user signs in, not when a session is read. A session open when the user turns on a second factor stays open, and the README says so.
- Everything else is signed out of that scope and held as a half-finished sign-in. That includes an app's own `signIn(user)`. An app can add a strategy to the list by name.

**Then it asks.** The user goes to a page that takes a code, a backup code or a security key. Refusing instead would turn away someone who signs in only with GitHub and then turns codes on. The rules for the half-finished sign-in:

- The scope is signed out until the second step succeeds. `currentUser` is null on every route, Devise's own pages and JSON requests included. It is not a signed-in user behind a gate.
- It expires after a few minutes, works once, and belongs to one browser session.
- Wrong codes count towards `lockable`.
- A provider's own second factor is not trusted. Not every provider says whether one was used for this sign-in, and the audit did not check which do.

It ships in two steps: a guard that refuses, then one that asks. An app that wants no second page can keep refusing.

The prototype only refuses. It passed the audit's 24-step flow in Ruby and in trails, and is about 20 lines. Nothing that asks has been written yet. **None of it has had a security review.** One review covers the guard and the code that the generator writes for provider logins, where a mistake hands over an account. It comes after both are built. Until it passes, `package.json` has `"private": true`, so the release cannot publish the package.

### 3. The generator

`trails generate devise:suite:install User` writes the model's modules, the columns, the initializer settings, an OmniAuth callback that passes the event, and a translated sign-in page with each chosen way in. It asks the installed plugins what to offer.

**Provider logins get their own table.** Devise allows `omniauthable` on one model, with any number of providers. So the generator writes an `identities` table, unique on provider and ID, and a callback that follows these rules:

- A known login signs its user in. Email is never the key.
- A new login is linked only while the user is signed in, and after they confirm it. One that belongs to another user is refused.
- A new login with an unknown email creates an account. The email counts as confirmed only when the provider says that it verified it.
- A new login whose email already has an account is not linked. The user signs in first. Otherwise whoever gets that email onto a provider account takes over the user's.
- A provider may send no email. The callback asks for one and confirms it.
- The last way in cannot be removed.
- A user who never set a password is not sent to the expired-password page, and can set one.

All of it is code the app owns. The package adds no defaults that an app cannot see in its own files.

### 4. What it depends on

`devise` and `warden`. The plugins are optional peers, and a rule about a plugin that is not installed does nothing. Importing the package must not load a plugin. With no gem to compare with, it has no Ruby source in the parity gates, and its names follow Devise's style.

## Non-goals

- **Installing every plugin:** an app adds the ones it wants. A package that pulled in all of them would put code in apps that never use it.
- **Changing what the ported gems do:** they stay faithful. Port bugs are fixed in their own packages, under RFC 0424.
- **Fixing import order:** nothing unsafe depends on it. trails#12173 fixed the one bypass, and its tests load the two second-factor packages in both orders.
- **Supporting the second `devise_for` scope from devise-passwordless's README:** it makes a separate scope, so `currentUser` is not set. The generator writes one action instead.

## Alternatives considered

- **A lint rule for import order.** Cheap, but it would catch none of the rows in Motivation.
- **A package that only depends on and orders the plugins.** It makes the unsafe combination easier to reach without saying so.
- **Only documentation.** `devise-readmes-cover-plugin-combinations` does this anyway. It does not help an app that never reads it.
- **Put the checks in `@blazetrails/devise`.** Devise upstream has none of them, and that package mirrors the gem.
- **Leave it as example code in the gallery.** Enough if nobody combines plugins. Copied security code does not get fixes.

## Rollout

1. **Prove it in the gallery first** (RFC 0424): `two-factor-strategies-run-the-security-key-step`, `devise-password-readers-on-the-model-class`, `devise-gallery-everything-account`, `devise-gallery-everything-identities`, `devise-gallery-everything-second-step`, `devise-gallery-everything-sign-in`. The first two merged in trails#12173. This RFC stays `draft` until the rest are done.
2. **Check:** `devise-suite-package-and-boot-check`
3. **Guard:** `devise-suite-second-factor-guard`, then `devise-suite-guard-asks-for-the-second-factor`
4. **Setup:** `devise-suite-install-generator`, then `devise-suite-generator-writes-provider-logins`
5. **Review and adopt:** `devise-suite-security-review`, which allows the package to be published, then `devise-suite-gallery-uses-the-package`

Seven pull requests, about 3,050 lines.

## Verification

- Each of the 6 rules has a test app that trips it and one that does not.
- An app that draws its routes lazily still stops at boot on an unsafe combination.
- Each of the four rows in Motivation is stopped at boot, stopped by the guard, or avoided by the generated code. A test shows which.
- With a second factor on, every way in leads to the second step, and no route treats the user as signed in before it.
- One user links GitHub, GitLab and Facebook with mocked responses and signs in with each. Live sign-in needs an app registered with each provider and is checked by hand.
- The 24-step flow, with the second step where it had a refusal, passes in an app made by `trails new` and the generator, with no edits.
- The gallery's "everything" account drops its own hook for the package's, and its tests pass unchanged.
- An app with `devise` and the package, and no plugins, boots without loading one.

## Open questions

1. **Is there a need?** Separate account types are the safer default, and the gallery teaches them. Recommendation: decide after the gallery's "everything" account exists, by how much of its code another app would copy. Build the package if the hook and the second-step page would be copied unchanged. Otherwise close this RFC, and the gallery stays the example.
2. **Should the guard ask for the code instead of refusing?** Resolved on 2027-01-01: it asks, since the operator wants a user to sign in by whatever means they choose (Design § 2).
3. **The name.** `devise-suite` is a placeholder. Recommendation: settle it before the package story starts. It should not read as a port of a gem.

## Changelog

- 2027-01-01: initial RFC, from the `devise-plugins` audit. The guard asks for the second factor instead of refusing, and the generator writes a table of provider logins. A review before merge folded the password-reset rule into the guard rule, settled open sessions and older remember-me cookies, and made the check run at boot with lazy routes. One security review covers the guard and the generated code, and nothing is published before it.
