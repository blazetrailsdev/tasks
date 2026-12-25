---
title: "encrypted-string-attributes-with-a-non-utf8-header-read-as-strings"
status: in-progress
updated: 2026-12-25
rfc: "0296-activerecord"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11831
claim: "2026-12-25T00:50:32Z"
assignee: "encrypted-string-attributes-with-a-non-utf8-header-read-as-strings"
blocked-by: null
closed-reason: null
---

## Context

`EncryptedAttributeType#deserialize` (`packages/activerecord/lib/encryption/encrypted-attribute-type.ts`) returns a `Uint8Array` for a `:string` attribute when the message header names an encoding other than UTF-8, because `Cipher#decrypt` (`packages/activerecord/lib/encryption/cipher.ts:30`) calls `forceEncoding`, which answers bytes for every encoding but UTF-8. Rails writes that header whenever the String was not UTF-8 (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/encryption/cipher.rb:17`), which includes every value of `SecureRandom.hex` (US-ASCII) and of `ROTP::Base32.random` (ASCII-8BIT). In Ruby such a String is still a String: it compares equal to the UTF-8 one and answers every String method. In trails `str.replaceAll` raises.

Found by reading rows the Ruby gem devise-two-factor 6.4.1 wrote (`packages/devise-two-factor/test/fixtures/ruby-written/users.json`). `TwoFactorAuthenticatable#otp_secret` decodes the bytes itself for now.

Second effect: `isChangedInPlace` compares two decrypted values with `!==`, so two byte arrays always differ and the column is encrypted and written again on every save.

`packages/activerecord/test/cases/encryption/encryptable-record.test.ts:320,450,467` port Rails tests that assert the encoding of the reloaded value, so the encoding has to stay readable or those assertions need a receipt under `docs/porting/strings.md`.

## Acceptance criteria

- [ ] An encrypted `:string` attribute whose stored header is `US-ASCII` or `ASCII-8BIT`, and whose bytes are ASCII only, reads as a JS string.
- [ ] Saving another column of that record does not write the encrypted column.
- [ ] The conversion in `packages/devise-two-factor/lib/models/two-factor-authenticatable.ts` and its receipt are deleted.
- [ ] The ported encoding tests in `encryptable-record.test.ts` still pass or carry a receipt.
