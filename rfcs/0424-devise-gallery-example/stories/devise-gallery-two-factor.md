---
title: "devise-gallery: two-factor sign-in"
status: in-progress
updated: 2026-12-27
rfc: "0424-devise-gallery-example"
cluster: gallery-playground
packages: ["devise-two-factor", "website"]
deps:
  [
    "devise-gallery-in-the-playground",
    "devise-two-factor-backupable",
    "devise-two-factor-generator",
  ]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11931
claim: "2026-12-27T10:58:22Z"
assignee: "devise-gallery-two-factor"
blocked-by: null
closed-reason: null
---

## Context

RFC § Rollout. Waits for `@blazetrails/devise-two-factor` (RFC 0419). The gem ships no
screens, so the page has to supply setup and the backup codes. `@blazetrails/rqrcode` draws
the QR code. A model with `twoFactorAuthenticatable` must not list
`databaseAuthenticatable`, or a password alone signs in.

## Acceptance criteria

- [ ] A `TwoFactorUser` turns two-factor on by scanning a QR code and entering a code. It
      is not on until a code is accepted.
- [ ] Sign-in then asks for a code. A wrong code and a used code are refused.
- [ ] Backup codes are shown once, and each works once.
- [ ] For visitors without an authenticator app, the page can show the current code,
      marked as a demo only.
- [ ] The page covers the gem's warnings, including that a password reset or a magic link
      signs in without a code unless configured otherwise.
- [ ] Encryption keys are set for development and the playground, and are marked as
      examples.
- [ ] The index no longer says two-factor is coming. Integration and smoke tests cover the
      flow.
