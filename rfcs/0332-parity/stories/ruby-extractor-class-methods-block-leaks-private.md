---
title: "ruby-extractor-class-methods-block-leaks-private"
status: draft
updated: 2026-09-22
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The extractor half has landed: `process_concern_class_methods`
(`packages/parity/lib/api-compare/extract-ruby-api.rb:1774`, trails#10117) gives a
`class_methods do … end` block its own visibility frame, so a bare `private` inside it no longer reaches
the methods after it. `encrypted_attribute?`, `ciphertext_for`, `encrypt` and `decrypt` are public in
`activerecord/lib/active_record/encryption/encryptable_record.rb`, and their ports in
`packages/activerecord/lib/encryption/encryptable-record.ts` carry no `@internal`.

Their declarations on `Base` still do: `isEncryptedAttribute`, `ciphertextFor`, `encrypt` and `decrypt`
at `packages/activerecord/lib/base.ts:1955-1962`. That keeps public Rails API out of the generated
reference.

## Acceptance criteria

- The four `@internal` tags in `base.ts` are removed.
- An extractor test pins the leak: a public method after a `class_methods` block that contains `private`
  extracts as public.
