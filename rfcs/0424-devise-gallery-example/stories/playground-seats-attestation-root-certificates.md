---
title: "playground-seats-attestation-root-certificates"
status: in-progress
updated: 2027-01-01
rfc: "0424-devise-gallery-example"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12183
claim: "2027-01-01T17:29:30Z"
assignee: "devise-gallery-page-titles"
blocked-by: null
closed-reason: null
---

## Context

The playground's Devise gallery loads `webauthn` and its two attestation gems (trails#12158), but the certificate files
they read are not in the tab's filesystem. `packages/browser-runtime/vite.ts` (`ENGINE_FILES`) seats only `.js` and `.tse`.

- **TPM:** `packages/tpm-key-attestation/lib/key-attestation.ts:30` globs `certificates/*/RootCA/*.*`. In a tab it finds
  none, so every `tpm` statement is refused. The gem reads them at
  `vendor/tpm-key_attestation/v0.14.3/lib/tpm/key_attestation.rb` (`TRUSTED_CERTIFICATES`). There are 25 files, 100 KB, some binary.
- **Android:** `packages/android-key-attestation/lib/statement.ts:21` reads `google-hardware-attestation-root.pem`. In a tab
  that raises `ENOENT` in place of a verification result.

The gem asks for no attestation by default, so the gallery's own flow does not reach either. An app edited in the tab to ask
for `direct` attestation does.

## Acceptance criteria

- [ ] In a tab, `KeyAttestation.TRUSTED_CERTIFICATES` and `Statement.GOOGLE_ROOT_CERTIFICATES` hold the certificates they
      hold on Node, read from the packages' own files.
- [ ] A browser-runtime test verifies a `tpm` and an `android-key` statement against them.
- [ ] The blog, Bookshelf and chat do not fetch the certificates.
