---
title: "ported-constants.json names a constSet owner by its Ruby path and lists TopLevel root modules"
status: in-progress
updated: 2027-01-01
rfc: "0478-app-parity-on-large-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12139
claim: "2026-12-31T23:51:40Z"
assignee: "app-parity-matches-range-and-byte-defaults"
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#12133, which regenerated `packages/app-parity/lib/ported-constants.json`
with the webauthn, tpm-key-attestation and android-key-attestation packages. The cause is in
`rowsOf` of `scripts/ported-constants.ts`, so a hand edit of the JSON only fails `--check`.

1. **A `constSet` receiver is read as the full Ruby path.** `CONST_SET` turns the TypeScript
   receiver into the owner (`space.replaceAll(".", "::")`), but the receiver is a local.
   - `packages/tpm-key-attestation/lib/key-attestation.ts:172`, `constSet(KeyAttestation, "Error", Error)`,
     writes `KeyAttestation::Error`. The gem defines `TPM::KeyAttestation::Error`
     (tpm-key_attestation `lib/tpm/key_attestation.rb:26`), and that key is missing.
   - `packages/nokogiri/lib/css/tokenizer.ts:138`, `constSet(CSS, "Tokenizer", Tokenizer)`, writes
     `CSS::Tokenizer` beside the right `Nokogiri::CSS::Tokenizer`.

   Scaffold then reports `TPM::KeyAttestation::Error` as not exported by its port, and an app's own
   `KeyAttestation::*` or `CSS::*` can be taken for a gem constant.

2. **`TopLevel.X = X` is not read.** Root modules seated that way have no row unless another table
   names them: `WebAuthn` (`packages/webauthn/lib/namespaces.ts:79`), `COSE`, `TPM` and
   `AndroidKeyAttestation` (`packages/android-key-attestation/lib/namespaces.ts:27`). `JWT`, `Devise`
   and `Flipper` have one. A direct reference to `WebAuthn` finds no port, though the package
   exports it.

## Acceptance criteria

- The owner of a `constSet` row is the receiver's Ruby class path, not its local name:
  `ported-constants.json` has `TPM::KeyAttestation::Error`, and has neither `KeyAttestation::Error`
  nor `CSS::Tokenizer`.
- A root module seated with `TopLevel.X = X` and exported by its package has a row; `WebAuthn`,
  `COSE`, `TPM` and `AndroidKeyAttestation` do.
- The JSON is regenerated after `pnpm build`, every other changed key is checked against its gem,
  and a test covers both cases.
