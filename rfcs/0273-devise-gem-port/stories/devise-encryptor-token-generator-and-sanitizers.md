---
title: "devise: port Encryptor, TokenGenerator, ParameterFilter and ParameterSanitizer"
status: in-progress
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: devise-core
packages: ["devise", "bcrypt"]
deps: [devise-module-config-and-orm]
deps-rfc: []
est-loc: 520
priority: null
pr: trails#11285
claim: "2026-12-09T01:23:23Z"
assignee: "devise-encryptor-token-generator-and-sanitizers"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/lib/devise/encryptor.rb` (24, bcrypt), `token_generator.rb` (32,
`OpenSSL::HMAC` via ActiveSupport::KeyGenerator), `parameter_filter.rb`
(44), `parameter_sanitizer.rb` (172). RFC § Design 6.
Test: `test/parameter_sanitizer_test.rb` (105).

## Acceptance criteria

- Four files ported; test passes.
- A trails-only test verifies a fixed digest produced by Ruby devise with
  `Devise::Encryptor.compare` (and a trails digest with Ruby, recorded as a
  fixture string).
