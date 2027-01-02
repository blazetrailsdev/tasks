---
title: "omniauth-saml tries every service provider decryption key, as ruby-saml's decrypt_multi does"
status: done
updated: 2027-01-02
rfc: "0489-package-rfc-tail"
cluster: null
packages: ["omniauth-saml"]
deps: []
deps-rfc: []
est-loc: 130
priority: null
pr: trails#12198
claim: "2027-01-02T02:12:41Z"
assignee: "omniauth-saml-tries-every-sp-decryption-key"
blocked-by: null
closed-reason: null
---

## Context

ruby-saml tries every service provider decryption key in turn, which is how an app rotates its key;
trails raises `SettingError` when `spCertMulti` has more than one.

- Ruby: `vendor/ruby-saml/v1.18.1/lib/onelogin/ruby-saml/utils.rb:284-297` (`decrypt_multi`) and `settings.rb:252` (`get_sp_decryption_keys`).
- trails: `packages/omniauth-saml/lib/ruby-saml/settings.ts:415` raises "only one decryption key can be used at a time". `response.ts` (`decryptAssertion`) and `node-saml.ts:115` (`responseOptions`) take the first key.

node-saml accepts one `decryptionPvk`. trails#12021 added `Utils.decryptData`, so the adapter can find
the key that decrypts the assertion and give node-saml that one.

## Acceptance criteria

- [ ] `Utils.decryptMulti` tries each key and raises the first key error when none works, as in Ruby.
- [ ] `spCertMulti` with several encryption keys no longer raises. An assertion encrypted for any of them is accepted, whether the signature is on the Response or inside the encrypted assertion.
- [ ] An assertion encrypted for none of them is rejected with a `ValidationError`.
- [ ] `security.checkSpCertExpiration` still skips an expired pair.
- [ ] The `spCertMulti` line is removed from the README's list of options that raise.
