---
rfc: "0000-devise-suite"
title: "@blazetrails/devise-suite: a boot check, a second-factor guard and a generator for apps that combine Devise plugins"
status: draft
created: 2027-01-01
updated: 2027-01-01
owner: "@deanmarano"
packages:
  - devise-suite
  - devise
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
2. **A guard** that refuses a sign-in which skipped the user's second factor.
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

It runs where Devise configures Warden, once the routes are drawn (`packages/devise/lib/trails/routes.ts:97`). By then every `deviseFor` mapping exists and names its modules. Each rule yields an error or a warning.

| Rule                                                                                                            | Level   |
| --------------------------------------------------------------------------------------------------------------- | ------- |
| `databaseAuthenticatable` with `twoFactorAuthenticatable`                                                       | error   |
| `magicLinkAuthenticatable` with a password module, and `isPasswordRequired` still returns devise-passwordless's | error   |
| A second-factor module and a way in that skips it, with no guard on that scope                                  | error   |
| A second-factor module with `recoverable`, and `signInAfterResetPassword` on                                    | error   |
| `validatable` with `secureValidatable`                                                                          | warning |
| Two code strategies with `lockable`: each bad sign-in counts twice                                              | warning |
| Code strategies ahead of the magic link strategy with `lockable`: a link can lock the account                   | warning |

- **An error stops the boot in every environment**, and names the model, the modules and the fix.
- **An app can accept a rule by name for one scope**, in config. There is no switch for all of them.
- **The check must not guess.** A rule fires only on what it can read. OmniAuth callbacks are the app's own code, so the missing event is in the README and the generated controller, not in a rule.

### 2. The guard

A Warden `prependAfterSetUser` hook, turned on per scope. It runs before every other hook, so a refused sign-in has no side effects: it does not end another session or set a cookie.

- It asks the record `isSecondFactorRequired()`. The default is true with codes on or a key registered.
- It lets in the strategies that proved a second factor, and a passkey, which needs user verification.
- It lets in remember-me cookies, since one is set only after a sign-in the guard allowed. Turning on a second factor must end the older ones, so the guard does that too.
- Everything else is signed out of that scope with a message. That includes an app's own `signIn(user)`. An app can add a strategy to the list by name.

**The guard refuses. It does not ask for the code.** Asking needs a half-signed-in state that no page mistakes for a signed-in one. See open question 2.

The prototype passed the audit's 24-step flow in Ruby and in trails. It is about 20 lines and **has had no security review**. The review is a story, and the package is not published before it.

### 3. The generator

`trails generate devise:suite:install User` writes the model's modules, the columns, the initializer settings, an OmniAuth callback that passes the event, and a translated sign-in page with each chosen way in. It asks the installed plugins what to offer.

All of it is code the app owns. The package adds no defaults that an app cannot see in its own files.

### 4. What it depends on

`devise` and `warden`. The plugins are optional peers, and a rule about a plugin that is not installed does nothing. Importing the package must not load a plugin.

## Non-goals

- **Installing every plugin:** an app adds the ones it wants. A package that pulled in all of them would put code in apps that never use it.
- **Changing what the ported gems do:** they stay faithful. Port bugs are fixed in their own packages, under RFC 0424.
- **Fixing import order:** nothing unsafe depends on it, and `two-factor-strategies-run-the-security-key-step` has to keep it that way.
- **Supporting the second `devise_for` scope from devise-passwordless's README:** it makes a separate scope, so `currentUser` is not set. The generator writes one action instead.

## Alternatives considered

- **A lint rule for import order.** Cheap, but it would catch none of the rows in Motivation.
- **A package that only depends on and orders the plugins.** It makes the unsafe combination easier to reach without saying so.
- **Only documentation.** `devise-readmes-cover-plugin-combinations` does this anyway. It does not help an app that never reads it.
- **Put the checks in `@blazetrails/devise`.** Devise upstream has none of them, and that package mirrors the gem.
- **Leave it as example code in the gallery.** Enough if nobody combines plugins. Copied security code does not get fixes.

## Rollout

1. **Prove it in the gallery first** (RFC 0424): `two-factor-strategies-run-the-security-key-step`, `devise-password-readers-on-the-model-class`, `devise-gallery-everything-account`, `devise-gallery-everything-sign-in`. This RFC stays `draft` until they are done.
2. **Check:** `devise-suite-package-and-boot-check`
3. **Guard:** `devise-suite-second-factor-guard`, then `devise-suite-guard-security-review`
4. **Setup:** `devise-suite-install-generator`, then `devise-suite-gallery-uses-the-package`

Five pull requests, about 2,000 lines.

## Verification

- Each of the 7 rules has a test app that trips it and one that does not.
- Each of the four rows in Motivation is stopped at boot, refused by the guard, or avoided by the generated code. A test shows which.
- The 24-step flow passes in an app made by `trails new` and the generator, with no edits.
- The gallery's "everything" account drops its own hook for the package's, and its tests pass unchanged.
- An app with `devise` and the package, and no plugins, boots without loading one.

## Open questions

1. **Is there a need?** Separate account types are the safer default, and the gallery teaches them. Recommendation: decide after the gallery's "everything" account exists, by how much of its code another app would copy.
2. **Should the guard ask for the code instead of refusing?** It is what users expect after a magic link. It also needs a pending state and a page. Recommendation: refuse in the first version, and ask in a follow-up RFC.
3. **The name.** `devise-suite` is a placeholder. Recommendation: settle it before the package story starts. It should not read as a port of a gem.

## Changelog

- 2027-01-01: initial RFC, from the `devise-plugins` audit
