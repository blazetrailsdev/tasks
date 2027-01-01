---
title: "devise-gallery: a security key as the second step at sign-in"
status: in-progress
updated: 2027-01-01
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["devise-webauthn", "website"]
deps:
  [
    "devise-webauthn-second-factor-sign-in",
    "devise-webauthn-security-key-management",
    "devise-gallery-passkeys",
  ]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#12183
claim: "2027-01-01T17:29:30Z"
assignee: "devise-gallery-page-titles"
blocked-by: null
closed-reason: null
---

## Context

The second half of `devise-webauthn` (draft RFC 0480): `webauthnTwoFactorAuthenticatable` asks for a security key after
the password. `devise-gallery-passkeys` made the account type and the page.

- **Only password sign-in asks for the key.** A password reset, a magic link, OmniAuth and an invitation do not (RFC 0480
  § 7). The gem's README upstream leaves this out. `TwoFactorUser` already sets `signInAfterResetPassword: false`
  for the same reason (`examples/devise-gallery/app/models/two-factor-user.ts`).
- **Failed keys do not count toward a lock**, since the strategies never call `isValidForAuthentication`.
- **A security key becomes a passkey** only if it is discoverable and had user verification when it was added.

## Acceptance criteria

- [ ] The account gains `webauthnTwoFactorAuthenticatable`. A visitor adds a security key, signs out, and is then asked for
      it after the password. The password alone does not sign in.
- [ ] A visitor can upgrade a security key to a passkey, and the page says why some keys cannot be.
- [ ] The page says whether adding a passkey also turns the second step on, and that removing the last key turns it off.
- [ ] A password reset does not sign in without the key. The page lists the other ways in that skip it.
- [ ] The page compares this with the two-factor page's codes: a key cannot be phished, and this gem has no backup codes,
      so it says what to do about a lost key.
- [ ] Integration tests with `WebAuthn::FakeClient` cover the two-step sign-in, a refused key, another account's key and an
      expired second step.
- [ ] The strings added are translated in all five languages.
- [ ] The playground smoke test covers the two-step sign-in in Chromium, with a virtual authenticator.
- [ ] The gallery's README covers the second factor.
