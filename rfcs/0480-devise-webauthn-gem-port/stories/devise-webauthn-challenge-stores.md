---
title: "Challenge stores and the credential parameter"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: devise-webauthn-core
packages:
  - devise-webauthn
deps:
  - "devise-webauthn-package-setup"
  - "webauthn-fake-client"
deps-rfc: []
est-loc: 550
priority: null
pr: trails#12138
claim: "2026-12-31T23:30:06Z"
assignee: "devise-webauthn-challenge-stores"
blocked-by: null
---

## Context

`challenge_stores/{session,cache}.rb`, `challenge_store_access.rb` and `public_key_credential_param.rb`. The cache
key is the purpose and a digest of the challenge, and the result of `delete` decides who used it. Session and cache are
async in trails. Follow the answer to Open question 1.

RFC sections: § 5 to § 7.

## Acceptance criteria

- [ ] The 4, 6, 4 and 6 examples of the four specs pass.
- [ ] Consuming the same cached challenge twice at the same time gives it to one caller only, for the memory and Redis stores.
- [ ] The file store is tested too: `file-store.ts:174-186` returns `false` to the caller whose delete finds the file gone.
- [ ] A `NullStore` refuses every challenge.
- [ ] `pending?` returns a promise, and every caller awaits it.
