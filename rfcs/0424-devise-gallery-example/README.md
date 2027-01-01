---
rfc: "0424-devise-gallery-example"
title: "examples/devise-gallery: every ported Devise plugin in one app, on Node and in the playground, with mail opened by letter_opener"
status: active
created: 2026-12-24
updated: 2027-01-01
owner: "@deanmarano"
packages:
  - letter-opener
  - browser-runtime
  - website
  - devise
  - devise-i18n
  - devise-invitable
  - devise-passwordless
  - devise-security
  - devise-two-factor
  - omniauth
  - omniauth-oauth2
  - omniauth-openid
  - omniauth-rails-csrf-protection
  - rails-email-validator
  - "omniauth-github"
  - "omniauth-google-oauth2"
  - "omniauth-facebook"
  - "omniauth-gitlab"
  - "omniauth-auth0"
  - "omniauth-entra-id"
  - "omniauth-openid-connect"
  - "omniauth-saml"
  - "trailties"
  - "activerecord-cli"
  - "activestorage"
  - "devise-webauthn"
  - "webauthn"
clusters:
  - letter-opener
  - playground-runtime
  - gallery
  - gallery-playground
related-rfcs:
  - "0270-browser-app-images"
  - "0385-twitter-clone-full"
  - "0387-devise-invitable-gem-port"
  - "0388-devise-passwordless-gem-port"
  - "0389-devise-security-gem-port"
  - "0386-devise-i18n-gem-port"
  - "0376-omniauth-gem-port"
  - "0419-devise-two-factor-gem-port"
  - "0399-omniauth-openid-via-npm"
  - "0422-rails-i18n-gem-port"
  - "0262-campfire-port"
---

# RFC 0424 — A Devise gallery example

## Summary

Add `examples/devise-gallery`, an app with one page per ported Devise plugin. Each
page explains what the plugin adds and lets a visitor go through the whole flow, using one
of four account types. It runs on Node with `bin/trails server` and in the website
playground, where nothing needs installing.

Most of these flows go through email. When the app sends a message, it opens in a new
browser tab, so the visitor follows the link as a real user would. To do that, port
the `letter_opener` gem to `@blazetrails/letter-opener`, with the npm `open` package
standing in for `launchy`. In the playground, the editor page opens the tab.

The gallery is planned as 23 stories, about 9,700 estimated lines. The first version covers
the plugins ported today. A two-factor page follows when RFC 0419 lands.

This RFC also supersedes RFC 0385 and takes its five open stories, about 1,600 lines. They
close gaps in the ports that `examples/twitter-clone` works around (§ 10).

## Motivation

- **Nothing shows the plugins working together.** trails has ported Devise and eight
  gems around it. `examples/twitter-clone` uses Devise alone, without `omniauthable`,
  and no example uses the others.
- **No app has run them together.** Each package is tested against its own small app.
  devise-security, devise-passwordless and devise-invitable all patch Devise at load,
  and no test boots the three at once.
- **Reading an email takes a workaround.** `examples/twitter-clone` has a
  `MailboxController` that reads `tmp/mails` and picks out links with a regular
  expression. A Rails developer would add `letter_opener`, which has about 129 million
  downloads. No RFC or story tracks a port of it.
- **The playground has no mail or accounts example.** It does not load Action Mailer
  or any Devise package.

## Design

### 1. What each plugin gets

| Plugin                                   | Gallery page                       | Email it opens                                                   |
| ---------------------------------------- | ---------------------------------- | ---------------------------------------------------------------- |
| devise                                   | Classic account, all 10 modules    | Confirmation, password reset, unlock, email and password changed |
| omniauth, omniauth-rails-csrf-protection | "Sign in with Developer"           | —                                                                |
| devise-passwordless                      | Magic link                         | Magic link                                                       |
| devise-invitable                         | Invitations                        | Invitation                                                       |
| devise-security, rails-email-validator   | Strict account, all 7 modules      | Unlock, password reset                                           |
| devise-i18n                              | Language switcher on every page    | Every email above, in the chosen language                        |
| omniauth-oauth2, omniauth-openid         | Setup page with code, no live demo | —                                                                |
| devise-two-factor (after RFC 0419)       | Two-factor account                 | —                                                                |

### 2. Account types

Each page has its own model and scope. Plugins replace two of Devise's modules:
`secureValidatable` replaces `validatable`, and `twoFactorAuthenticatable` replaces
`databaseAuthenticatable`. Magic links bring their own sessions controller, and Devise allows
`omniauthable` on one model only, unless the path prefix is set. One model can hold all the
others, but it is unsafe without app code. `devise-gallery-everything-account` adds that
model as a further account type. The first four are:

| Model      | Modules                                                                                                                                                                                               |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `User`     | `databaseAuthenticatable`, `registerable`, `recoverable`, `rememberable`, `validatable`, `confirmable`, `lockable`, `timeoutable`, `trackable`, `omniauthable`                                        |
| `Member`   | `magicLinkAuthenticatable`, `registerable`, `rememberable`                                                                                                                                            |
| `Teammate` | `databaseAuthenticatable`, `recoverable`, `rememberable`, `validatable`, `invitable`                                                                                                                  |
| `Admin`    | `databaseAuthenticatable`, `recoverable`, `lockable`, `secureValidatable`, `passwordExpirable`, `passwordArchivable`, `sessionLimitable`, `expirable`, `securityQuestionable`, `paranoidVerification` |

**How a visitor gets each account.** `User` and `Member` have a sign-up page. The first
`Teammate` is seeded and invites the rest. `Admin` has no sign-up page, and devise-security
ships no screen for choosing a security question, so one `Admin` is seeded with its question
and answer set. Each page
shows its seeded login, and the strict page also shows the answer.

The strict page's flows change the password, lock the account and expire it. A "Reset this
account" button on both pages puts the seeded account back, and works while signed out. A
password printed on a page must not exist in production, so the seeds create neither account
there.

Running several scopes in one app needs these settings, each found by reading the
ported code:

- **`signOutAllScopes` is false.** The default signs a visitor out of every page at
  once.
- **An expired `Admin` must not lock the gallery.** devise-security's
  `handlePasswordChange` and `handleParanoidVerification`
  (`packages/devise-security/lib/controllers/helpers.ts`) run on every non-Devise
  controller and check every scope. Controllers outside the strict page override
  `isIgnorePasswordExpire` and `isIgnoreParanoidVerificationCode`.
- **The security question also needs a captcha.** `securityQuestionForUnlock` puts
  both `checkCaptcha` and `checkSecurityQuestion` on `Devise::UnlocksController`
  (`packages/devise-security/lib/patches.ts`), and both must pass. The gem expects the
  app to supply `isValidCaptcha`, so the gallery defines a small sum captcha.
- **That patch applies to every scope.** `User` is lockable too, so it gets its own
  unlocks controller that skips the two checks.
- **One mailer serves all scopes.** `Devise.mailer` is
  `Devise::Passwordless::Mailer`, which extends `Devise::Mailer`, where
  devise-invitable adds its message.
- **`sessionLimitable` clears the whole session** when it signs out the older session,
  so the other pages are signed out as well. The page says so.

### 3. Time and other devices

Session timeout, password expiry (3 months), account expiry (90 days) and automatic unlock
all wait for time to pass. The gallery keeps realistic settings and adds demo buttons that
change the visitor's own account. Devise's code then does the rest. Two of them work while
signed out: "Let the lock run out", on the account just locked, and "Reset this account", on
the seeded one. The buttons'
routes are not drawn in production, so copying the app does not copy a way to expire an
account.

| Button                    | What it changes                                                        | What Devise does next                    |
| ------------------------- | ---------------------------------------------------------------------- | ---------------------------------------- |
| Pretend I was idle        | `last_request_at` in the Warden session                                | Signs out: session timed out             |
| Expire my password        | `password_changed_at`                                                  | Sends you to the new-password page       |
| Expire my account         | `last_activity_at`, then signs out                                     | Refuses the next sign-in                 |
| Let the lock run out      | `locked_at`                                                            | Allows the next sign-in                  |
| Sign in on another device | `unique_session_id`, through `updateUniqueSessionIdBang`               | Signs this session out on the next click |
| Ask me for a code         | Generates a paranoid verification code and shows it, as an admin would | Asks for the code on the next page       |
| Make an expired link      | Builds a magic link that is already out of date                        | Refuses the link                         |
| Age this invitation       | The invitation's dates, past `inviteFor`                               | Refuses the link                         |
| Reset this account        | Puts a seeded account back as seeded                                   | Allows the next sign-in                  |

"Sign in on another device" is needed because a playground tab keeps one cookie jar for
all its previews (`packages/browser-runtime/lib/cookie-jar.ts`), so a second window is
the same session. On Node, two browsers show it without the button.

The session timeout hook writes `last_request_at` before the action runs
(`packages/devise/lib/hooks/timeoutable.ts`), so a value the action writes survives to
the next request. A remembered session does not time out, and the page says so.

These buttons live in `app/controllers/demo/`, apart from the code worth copying.

### 4. `@blazetrails/letter-opener`

Port [letter_opener](https://github.com/ryanb/letter_opener) 1.10.0 (tag `v1.10.0`,
SHA `f6a925b0232be166fabdb63e75509b03aa659c54`, MIT) to a new published package. It is
221 lines of Ruby and two templates, with 70 upstream examples.

- **Files:** `configuration.rb`, `delivery_method.rb`, `message.rb`, `railtie.rb`, the
  `tmp:letter-opener` task, and the `default` and `light` templates.
- **Name:** the delivery method is `letterOpener`. `addDeliveryMethod` builds an accessor
  from the name (`letterOpenerSettings`), so it has to be an identifier. The task and the
  default directory, `tmp/letter-opener`, are names a user sees, so they are kebab-case.
- **Templates:** compiled at build time by `trails-tsc-views build-templates`, since
  trails cannot evaluate a template string. `Message#template` therefore resolves a
  compiled template instead of reading the file.

`launchy` 3.1.1 (tag `v3.1.1`, SHA `531d9d53fec158ada706db7eee635d5fa23237f9`, ISC)
is not ported. npm [`open`](https://www.npmjs.com/package/open) 11.0.4 (MIT) does its
work, the shape RFC 0399 settled for ruby-openid. It is a second source in the
package's `parity.config.ts`, and its 14 library files are `PERMANENT` `unportedFiles`
rows that name what replaces them. `lib/launchy.ts` holds the one call letter_opener
makes, `Launchy.open`, and keeps two behaviors:

- `LAUNCHY_DRY_RUN=true` prints instead of opening. Two upstream examples use it, and
  so do the gallery's own tests.
- A failure raises `Launchy::Error`. A machine with no browser, such as a server or
  container, must not fail in a way that hides where the message was written.

### 5. Opening a message in the playground

A tab has no `file://` and no processes, so three pieces take the place of `open`:

1. **The runtime's stand-in for npm `open`.** `packages/browser-runtime/vite.ts`
   already swaps nodemailer's SMTP client for a shim. The same alias swaps `open` for
   one that posts the message's path to the editor page.
2. **A URL for the message.** The runtime answers
   `/preview/<tab>/tmp/letter-opener/…` from its virtual filesystem, so the message's
   links to its text version and attachments work. The app's configuration is the same
   as on Node.
3. **The editor page opens the tab.** It calls `window.open`. If the browser blocks
   that, the page shows "Email sent: _subject_" with an Open button.

Links in the message point at `/preview/<tab>/…`, so following one continues in the new
tab with the same session. Two settings make that work:

- `config/environments/playground.ts` must exist. The runtime sets
  `TRAILS_RELATIVE_URL_ROOT`, which adds the `/preview/<tab>` prefix, only for an app
  that has it (`packages/browser-runtime/lib/host.ts`).
- That file sets `actionMailer.defaultUrlOptions` from the page's own location.

**When a tab is blocked.** Browsers allow a new tab for a short time after a click. A
click in the preview counts for the editor page around it. Two cases still fall back to
the notice: a slow request, and a preview popped out into its own window. Password
hashing in a tab runs in JavaScript, so the playground environment uses a low
`stretches` value to keep requests quick.

**Do not pass `noopener`.** With it, `window.open` returns `null` even when the tab
opens, so the page could not tell that it was blocked. The message is same-origin app
content, like the preview.

**Share guests.** A guest's request must not open a tab on the host's screen. The host
gets the notice only.

### 6. Running gems in the playground

- **Packages per starter.** The runtime has one shared package list and one for chat,
  and the build treats chat as the only heavy app (`CHAT_PACKAGE_NAMES`, `chatOnly`).
  Make that a list per starter. Visitors to the other apps then download none of the
  Devise packages.
- **Engine files.** The runtime seats helpers and views for turbo and actiontext only
  (`packages/browser-runtime/lib/main.ts`, `engineHelpers` and `engineViews`). Devise's
  packages also ship controllers, mailers, models, locales and required files. Read
  these from each package instead of from a fixed list.
- **Provider gems stay out of the tab.** omniauth-oauth2 and omniauth-openid only supply
  setup pages, and npm `openid` requires Node's `fs` and `crypto` when it loads. The
  gallery's package list leaves both out, and the type checker gets only their
  declarations.
- **A starter image without chat's build.** `scripts/images.ts` uses one flag for the
  playground environment, chat's Vite build and chat's stored files. Split it.
- **Seed dates.** Images are built at release time, and strict accounts expire after 90
  days. The starter sets `newest`, which shifts seeded dates to the day it is opened.

### 7. OmniAuth

The live demo uses OmniAuth's own `developer` strategy: a form that asks for a name and
email and signs in with them. It runs offline and exercises the real request and
callback phases, the POST-only rule and the CSRF check. The page says that it accepts
any email and must never be used in production.

omniauth-oauth2 and omniauth-openid have setup pages, each with a provider strategy,
its configuration and the reason there is no live demo: a provider needs a registered
app and a secret, and its token endpoint does not accept calls from a browser page.

### 8. Languages

The switcher offers English, Spanish, French, German and Japanese. devise-i18n,
devise-invitable and devise-security ship all five. devise-passwordless ships English
only, so the app adds its few strings.

- `config.i18n.availableLocales` lists the five, so the other locale files are not loaded.
- `config.i18n.fallbacks` is on. General validation messages come from rails-i18n, which
  RFC 0422 is porting as `@blazetrails/trails-i18n`. They stay in English until the
  gallery can add it.

### 9. Types

`examples/twitter-clone` builds with `--no-check`, because Devise's helpers are
untyped. That is worse here: the playground's editor type-checks the open app and would
mark its views as errors. The types for Devise's model modules
landed under RFC 0385 (`devise-model-modules-have-no-public-types`, trails#12045). Its
view-helper and per-mapping-helper stories are now in this RFC (§ 10), which also types the
plugin packages. The gallery drops its workarounds when all of these land.

### 10. Port gaps from RFC 0385

`examples/twitter-clone` stays the plain Devise app. RFC 0385 planned to remove its
workarounds by fixing the ports behind them, and this RFC finishes that work:

- `devise-view-helpers-untyped-in-app-views` types Devise's fixed view helpers, URL helpers
  and template constants.
- `devise-per-mapping-helpers-untyped` has `trails build` type the helpers each `deviseFor`
  mapping defines, such as `currentUser`. twitter-clone then drops `--no-check` and its
  controller's `declare` lines.
- `model-type-plugin-registers-gem-class-macros` lets a package register its model macros in
  its `package.json`. twitter-clone's `User` then drops its Devise interface merge.
- `test-env-leaves-schema-cache-cold-for-sync-new` warms the schema cache in trailties' test
  setup. twitter-clone then drops the warm in its `test/test-helper.ts`.
- `devise-install-readme-flash-snippet-needs-await` corrects the flash snippet in
  `devise:install`'s README to `<%= await notice %>`.

## Non-goals

- **letter_opener_web:** its inbox page. The operator chose `letter_opener` alone.
- **Porting launchy:** npm `open` replaces it, by operator decision.
- **A Mail panel in the editor:** the operator chose a new tab with a notice.
- **A demo OAuth provider or a live GitHub button:** the operator chose the developer
  strategy only.
- **Mongoid, reCAPTCHA and EasyCaptcha:** optional integrations of these gems that are
  not ported.
- **Moving twitter-clone off `MailboxController`:** it can use `@blazetrails/letter-opener`
  later. The only changes to twitter-clone here are the removed workarounds in § 10.
- **A Vite and Tailwind UI for twitter-clone:** RFC 0385 planned one. Its three stories are
  closed.
- **Running the gems' generators in the playground's Generate dialog:** it lists
  trailties' generators only.

## Alternatives considered

- **One realistic app instead of a gallery.** Closer to real code, but visitors would
  have to find features such as password expiry themselves. Not chosen by the operator.
- **Extend `examples/twitter-clone`.** Rejected: it is the plain Devise app
  a Rails developer would write, and four account types would undo that.
- **A delivery method inside the example.** Rejected by the operator: not reusable, and
  not how a Rails app does it.
- **Very short expiry times.** Rejected by the operator: sessions would end while people
  explore, and the settings would be bad ones to copy.
- **Wait for two-factor.** Rejected by the operator: RFC 0419 is still a draft
  with 15 stories.
- **Write messages to `public/`, so no runtime route is needed.** Rejected: they would
  appear in the editor's file tree and be saved into the app's image, and the app would
  be configured differently from Node.

## Rollout

Phase 2's first two stories can run alongside phase 1. Phase 4's account pages wait for
`playground-boots-devise`, because that is where the plan is most likely to change.

The ★ stories are the smallest useful slice, 12 stories and about 5,550 lines: sign up in
the playground, watch the email open, and confirm the account.

| Phase | Story                                                | Scope                                                          | est-loc |
| ----: | ---------------------------------------------------- | -------------------------------------------------------------- | ------: |
|     1 | ★ `letter-opener-package-setup`                      | Vendor both gems, package, parity config, `configuration.rb`   |     300 |
|     1 | ★ `letter-opener-launchy-over-npm-open`              | `Launchy.open`, dry run and errors over npm `open`             |     200 |
|     1 | ★ `letter-opener-message-and-templates`              | `message.rb`, both templates, 33 examples                      |     650 |
|     1 | ★ `letter-opener-delivery-method-and-trailtie`       | `delivery_method.rb`, trailtie, rake task, README, 37 examples |     650 |
|     2 | ★ `playground-packages-per-starter`                  | A package list and lazy chunks per starter                     |     300 |
|     2 | ★ `playground-seats-gem-engines`                     | Seat engines per starter, and boot Action Mailer               |     450 |
|     2 | ★ `playground-opens-launched-urls`                   | npm `open` shim, message URL, new tab and notice               |     400 |
|     3 | ★ `devise-gallery-app`                               | New app, index, plugin page layout, mail setup                 |     600 |
|     3 | ★ `devise-gallery-loads-every-plugin`                | Every live plugin installed together, a first `User`           |     450 |
|     3 | ★ `playground-boots-devise`                          | Environment file, package list, hidden starter, first boot     |     550 |
|     3 | ★ `devise-gallery-core-modules`                      | `User` with 9 Devise modules, and their time buttons           |     650 |
|     4 | `devise-gallery-omniauth-developer`                  | `omniauthable` with the `developer` strategy                   |     300 |
|     4 | `devise-gallery-passwordless`                        | `Member` with magic links                                      |     350 |
|     4 | `devise-gallery-invitable`                           | `Teammate` with invitations                                    |     400 |
|     4 | `devise-gallery-security-passwords-and-sessions`     | Seeded `Admin` with 5 devise-security modules, and reset       |     650 |
|     4 | `devise-gallery-security-questions-and-verification` | The last 2 devise-security modules, and captcha                |     450 |
|     4 | `devise-gallery-locales`                             | Language switcher over devise-i18n                             |     350 |
|     4 | `devise-gallery-provider-setup-pages`                | Pages with code for the two provider gems                      |     200 |
|     5 | ★ `devise-gallery-in-the-playground`                 | Dialog entry, three-browser smoke test, limits                 |     350 |
|     6 | `devise-gallery-playground-smoke`                    | One smoke step per plugin page                                 |     350 |
|     6 | `devise-extension-modules-have-public-types`         | Types for the plugins' model and controller methods            |     400 |
|     6 | `devise-gallery-type-checks`                         | Drop `--no-check` and the hand-written declarations            |     250 |
|     7 | `devise-gallery-two-factor`                          | Two-factor page, once RFC 0419 lands                           |     450 |

The port gaps from RFC 0385 (§ 10) are a separate track:

| Step | Story                                             | Waits for                                                    | est-loc |
| ---: | ------------------------------------------------- | ------------------------------------------------------------ | ------: |
|    1 | `devise-view-helpers-untyped-in-app-views`        | —                                                            |     400 |
|    1 | `test-env-leaves-schema-cache-cold-for-sync-new`  | —                                                            |      80 |
|    1 | `devise-install-readme-flash-snippet-needs-await` | —                                                            |      20 |
|    1 | `model-type-plugin-registers-gem-class-macros`    | `devise-model-modules-have-no-public-types` (RFC 0385, done) |     600 |
|    2 | `devise-per-mapping-helpers-untyped`              | `devise-view-helpers-untyped-in-app-views`                   |     500 |

RFC 0385 kept these in draft until trails#11502 merged, which it did on 2026-12-16. No other
work blocks step 1. They stay in draft only until the operator marks them ready.

Two ready stories wait for this track:

- `devise-gallery-type-checks` needs `devise-view-helpers-untyped-in-app-views` and
  `devise-per-mapping-helpers-untyped`. It also needs
  `devise-passwordless-module-has-public-types`, a draft in this RFC.
- `gem-model-macros-registered-with-trails-tsc` (RFC 0476) needs
  `model-type-plugin-registers-gem-class-macros`.

**Plugins on one model**, from the `devise-plugins` audit of 2027-01-01. The first two were port
bugs, the first a sign-in bypass. trails#12173 fixed both.

1. `two-factor-strategies-run-the-security-key-step`, `devise-password-readers-on-the-model-class`
2. `devise-gallery-everything-account`, which also needs `devise-gallery-passkeys` and
   `devise-gallery-security-keys`; and `devise-readmes-cover-plugin-combinations`
3. `devise-gallery-everything-identities` (any number of linked providers for one user) and
   `devise-gallery-everything-second-step` (ask for the second factor after any way in)
4. `devise-gallery-everything-sign-in`

Dependencies outside this RFC:

- `devise-gallery-two-factor` needs `devise-two-factor-backupable` and
  `devise-two-factor-generator` from RFC 0419. This RFC stays open until they land.

## Verification

- `parity:api` is 100% for letter_opener and `parity:test` is 70 of 70, with launchy's
  files covered by `unportedFiles` rows.
- Every row of the table in § 1 with a live demo has an integration test in
  `examples/devise-gallery/test` that goes through the flow, including reading the
  message letter_opener wrote and following its link.
- `pnpm playground:smoke` opens the gallery in Chromium, Firefox and WebKit, signs up,
  gets the message in a new tab, follows its link and is signed in. It repeats this with
  `window.open` blocked, through the notice.
- Opening the blog, Bookshelf or chat requests none of the gallery's chunks.
- When the RFC closes, the gallery builds with type checking on, and the playground's
  editor shows no problems in it.
- When the RFC closes, `examples/twitter-clone` builds with type checking on, its suite is
  green, and it holds none of RFC 0385's workarounds: no `--no-check` in `package.json`, no
  Devise `declare` line or interface merge in `app/models/user.ts` or
  `app/controllers/application-controller.ts`, and no schema warm in `test/test-helper.ts`.
- `devise:install`'s README shows `<%= await notice %>`.

**Not yet checked.** This design comes from reading the code. No Devise app has been
booted in a playground tab, and the five Devise packages have not been booted together.
`devise-gallery-loads-every-plugin` and `playground-boots-devise` are early in the plan to
find out. Any port bug they turn up is its own story in that package's RFC.

## Open questions

1. **What should the example be called?** Recommendation: **`devise-gallery`**, shown
   as "Devise gallery" in the playground.
2. **Should letter_opener be the default in a new app?** `trails new` could add it to
   development. Rails does not. Recommendation: **no**. Document it in the mailer guide
   instead.
3. **What if WebKit usually blocks the new tab?** Its limit after a click may be
   shorter than other browsers'. `devise-gallery-in-the-playground` measures it
   after a real sign-up. Recommendation: **accept the notice as WebKit's normal path** rather than opening an
   empty tab in advance.

## Changelog

- 2026-12-24: initial RFC. Operator decisions: a feature gallery; port letter_opener
  over npm `open`; a new tab with a fallback notice; OmniAuth's developer strategy only,
  with omniauth-oauth2 and omniauth-openid listed with code; demo buttons for time;
  ship without two-factor and add it when RFC 0419 lands.
- 2026-12-30: supersedes RFC 0385 and takes its five open port-gap stories (§ 10), with their
  order in Rollout and the removal of twitter-clone's workarounds in Verification.
- 2027-01-01: one model can hold modules from every plugin (§ 2 said it could not). Seven stories from
  the `devise-plugins` audit: two port bugs, an account type with everything on it, its
  provider logins, its second step, its pages, and README warnings. A package for this is the `devise-suite` RFC.
