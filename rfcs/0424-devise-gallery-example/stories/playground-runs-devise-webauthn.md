---
title: "Playground: run devise-webauthn in a tab, signature checks and browser script included"
status: in-progress
updated: 2027-01-01
rfc: "0424-devise-gallery-example"
cluster: playground-runtime
packages: ["browser-runtime", "website"]
deps:
  [
    "devise-webauthn-passkey-registration",
    "devise-webauthn-passkey-sign-in",
    "devise-webauthn-browser-script",
    "ruby-compat-openssl-native-verify",
  ]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#12158
claim: "2027-01-01T10:51:33Z"
assignee: "playground-runs-devise-webauthn"
blocked-by: null
closed-reason: null
---

## Context

RFC 0480 ports `devise-webauthn` and is still a draft. The gallery is the playground's `devise` starter, so once its
initializers load `@blazetrails/devise-webauthn`, the package has to boot and verify signatures in a browser tab.
RFC 0480 does not mention the playground. Three things stand in the way:

- **Signature checks.** `ruby-compat-openssl-native-verify` adds a synchronous `verify` to `CryptoAdapter`. A browser
  has only the asynchronous Web Crypto, so `packages/browser-runtime/lib/crypto.ts:148` cannot supply it and the
  JS code runs instead. RFC 0480 § 4 measured that at 64 to 390 ms for each check on Node.
- **The package list.** `packages/browser-runtime/lib/package-names.ts:127` names what the starter loads. The new
  packages are `devise-webauthn`, `webauthn`, `cbor` and the two attestation gems.
- **A browser script.** The gem's forms need `@blazetrails/devise-webauthn/webauthn.js`. The gallery has no JavaScript
  and no Vite build, and `packages/website/playground/scripts/images.ts` runs a build for chat only.

This story makes the packages work in a tab. The gallery's page is `devise-gallery-passkeys`.

## Acceptance criteria

- [ ] The packages load in the runtime. The gem's controllers, views, locale and routes are seated from the package,
      as the other Devise plugins' are.
- [ ] A test under the browser crypto adapter registers a credential and signs in with it, with `WebAuthn::FakeClient`,
      for ES256, RS256 and Ed25519. A wrong signature is refused.
- [ ] The PR body gives the time of one ES256 check in a tab in Chromium, Firefox and WebKit. If it is over 500 ms,
      say what the visitor sees meanwhile.
- [ ] An app served by the runtime can load `webauthn.js` as a module script under `/preview/<tab>/`. The file comes from
      the package, not from a copy in the example, and the same app loads it on Node.
- [ ] `navigator.credentials` works in the preview frame and in a popped-out preview. If a browser refuses it in the
      frame, the PR body names the browser.
- [ ] Opening the blog, Bookshelf or chat requests none of these packages.
