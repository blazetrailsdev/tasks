---
title: "devise-gallery: sign in with a passkey"
status: in-progress
updated: 2027-01-01
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["devise-webauthn", "webauthn", "website"]
deps:
  [
    "devise-webauthn-passkey-registration",
    "devise-webauthn-passkey-sign-in",
    "devise-webauthn-install-generators",
    "playground-runs-devise-webauthn",
  ]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#12166
claim: "2027-01-01T15:21:33Z"
assignee: "devise-gallery-passkeys"
blocked-by: null
closed-reason: null
---

## Context

`devise-webauthn` 0.6.0 (draft RFC 0480) adds two modules: `passkeyAuthenticatable`, which signs in with a passkey and
no password, and `webauthnTwoFactorAuthenticatable`, a security key after the password. This story covers the first,
and `devise-gallery-security-keys` adds the second to the same account and page.

Passkeys need no outside provider, so this page has a live demo, like the two-factor page
(`examples/devise-gallery/app/views/two-factor/show.html.tse`). Things to know:

- **The gem replaces Devise's password strategy when it loads** (RFC 0480 § 6), for every account type in the app.
  Its README says not to list its modules with `devise-two-factor`'s on one model. The gallery has both gems.
- **Origins.** The gem compares the origin exactly with `allowed_origins`. On Node that is `http://localhost:3000`;
  `http://127.0.0.1:3000` cannot work, because an IP address is not a valid RP ID. In the playground it is the page's
  own origin, which `config/environments/playground.ts` already reads for mail links.
- **The passkey outlives the account.** It is saved on the visitor's device for the site's domain. Resetting the
  playground app deletes the account and leaves the passkey behind, where it no longer works.
- **Languages.** The gem ships English only (`en.yml`), and the gallery's tests raise on a missing translation.
- Take option and parameter names from the package once it lands: RFC 0480's open questions 1 and 3 change some.

## Acceptance criteria

- [ ] A new account type, with `passkeyAuthenticatable`, its credentials table and its own scope. It lists no
      `devise-two-factor` module.
- [ ] After signing up with a password, a visitor adds a passkey, signs out, and signs in with the passkey alone. They can
      also name, list and remove passkeys.
- [ ] The index lists `devise-webauthn`, and `webauthn` as what it is built on, both leading to the page.
- [ ] The page says: passkeys need HTTPS or `localhost`; what a passkey left on the device means and how to delete it;
      and how to try it without a fingerprint reader or key, with the virtual authenticator in Chrome's
      developer tools.
- [ ] It carries the README's warnings on replay with a cookie session and on sign counts, and says which challenge
      store the gallery uses and why.
- [ ] Cancelling the browser's prompt leaves the page usable and shows a message.
- [ ] The other account types' password sign-ins behave as before, two-factor included, with tests that prove it.
- [ ] The gem's pages and messages are translated in all five languages.
- [ ] Integration tests use `WebAuthn::FakeClient` for adding a passkey, signing in, and refusals: another origin, a used
      challenge and a removed passkey.
- [ ] The playground smoke test goes through the flow in Chromium with a virtual authenticator, over CDP. Firefox and
      WebKit have none, so there it checks that the page opens and the script loads.
- [ ] The gallery's README covers the page and the settings changed.
