---
title: "magic-link-password-methods-are-declaration-only"
status: draft
updated: 2027-01-02
rfc: "0412-devise-passwordless"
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

Once `parity:api` reads a `declare` class property as a declaration without a body (`declare-class-property-is-not-extracted-as-bodyless`, RFC 0492), these names have only a `declare` in the file their Rails file maps to, so they count as declaration-only:

- `packages/devise-passwordless/lib/models/magic-link-authenticatable.ts:78-79` `isPasswordRequired` and `password`

Rails: `vendor/devise-passwordless/v1.1.0/lib/devise/models/magic_link_authenticatable.rb:16,27` defines each with `def` inside an `unless instance_methods.include?` guard. The port defines them with `rbModDefineMethod`, which the extractor does not read.

## Acceptance criteria

- [ ] The extractor reads the guarded `rbModDefineMethod` bodies, or the port takes a form it reads.
- [ ] The names leave the `DeclOnly` column of `pnpm parity:api --package devise-passwordless`, with no baseline row added.
