---
title: "devise-two-factor: read and write rows shared with a Rails app"
status: in-progress
updated: 2026-12-25
rfc: "0419-devise-two-factor-gem-port"
cluster: two-factor-app
packages: ["devise-two-factor"]
deps: ["devise-two-factor-backupable"]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11831
claim: "2026-12-25T00:33:05Z"
assignee: "devise-two-factor-reads-rows-written-by-rails"
blocked-by: null
---

## Context

RFC § Design 6. An app that moves to trails must keep its users' enrolments. A lost or
unreadable `otp_secret` locks every one of them out.

Checked by hand on 2026-12-23 in both directions, for `otp_secret` only, with Rails
8.1.4.1 and SHA-256 keys. RFC 0415's `paper-trail-reads-rows-written-by-ruby` is the
precedent for a fixture written by Ruby.

## Acceptance criteria

- [ ] A fixture written by the real gem on Rails 8.1.4.1 holds a user's `otp_secret`,
      `consumed_timestep` and backup codes, as a PostgreSQL array and as serialized
      JSON. The Ruby script that wrote it is checked in, with throwaway keys.
- [ ] That user signs in to a trails app with a TOTP code and with a backup code.
- [ ] A code that Rails recorded as used is refused in trails.
- [ ] A row written by trails is read back by the Ruby script. The PR body shows the run.
- [ ] A fixture encrypted with SHA-1 keys is read when `hashDigestClass` is SHA-1, and
      fails with a decryption error, not a sign-in, when it is not.
- [ ] A custom `key:` in `otpEncryptedAttributeOptions` works in both.
