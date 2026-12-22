---
title: "devise-passwordless: port the passwordless module, LoginToken and both tokenizers"
status: in-progress
updated: 2026-12-22
rfc: "0388-devise-passwordless-gem-port"
cluster: passwordless-core
packages: ["devise-passwordless"]
deps: ["devise-passwordless-package-setup"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11721
claim: "2026-12-22T16:35:37Z"
assignee: "devise-passwordless-f72a"
blocked-by: null
closed-reason: null
---

## Context

`lib/devise/passwordless.rb` (44: `deprecator`, `secret_key`,
`check_filter_parameters`, `FILTER_PARAMS_WARNING`),
`passwordless/login_token.rb` (12),
`tokenizers/message_encryptor_tokenizer.rb` (66),
`tokenizers/signed_global_id_tokenizer.rb` (20). RFC § Design 4.

## Acceptance criteria

- [ ] All four ported; tokens round-trip through `MessageEncryptor` /
      `SignedGlobalID` and raise `InvalidTokenError` / `ExpiredTokenError` as
      upstream.
- [ ] `spec/devise/passwordless_spec.rb` (7) and both tokenizer specs (10, 8)
      ported and passing.
