---
title: "ruby-compat-openssl-config-nconf-syntax"
status: in-progress
updated: 2026-12-08
rfc: "0268-jwt-full-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11249
claim: "2026-12-08T00:57:54Z"
assignee: "jwt-jwk-set-operator-aliases"
blocked-by: null
closed-reason: null
---

## Context

trails#11234 ported `OpenSSL::Config.parse` (`packages/ruby-compat/lib/openssl.ts`, `Config.parse`) for plain `[section]` / `name = value` lines only, against `vendor/ruby/v3.3.11/ext/openssl/ossl_config.c:82-91` (NCONF's `def_load_bio`, OpenSSL `crypto/conf/conf_def.c`). The remaining NCONF syntax raises `NotImplementedError`:

- double, single and backtick quoting, and `\` escapes (including `\#` and trailing `\` line continuation)
- `$var` / `${var}` / `$section::var` expansion
- `section::name = value` keys
- `.include` directives (a missing include is ignored) and `.pragma` directives (`.pragma abspath:true`)
- a trailing `\` continuing a comment line onto the next line
- `get_value("ENV", name)` reading the environment (NCONF's `ENV` section: section entry, then environment, then `default`); `vendor/ruby/v3.3.11/test/openssl/test_config.rb:218-225` `test_get_value_ENV`. `Config#getValue` (`packages/ruby-compat/lib/openssl.ts`) currently skips that arm

`vendor/ruby/v3.3.11/test/openssl/test_config.rb` `test_s_parse_format` and `test_s_parse_include` cover these.

## Acceptance criteria

- `Config.parse` handles each syntax above as NCONF does, and the `NotImplementedError` arms are removed.
- `test_s_parse_format`, `test_s_parse_include` and `test_get_value_ENV` are ported in `packages/ruby-compat/test/openssl/test-config.test.ts`, with Ruby's test names.
