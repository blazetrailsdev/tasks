---
title: "devise-two-factor: vendor 6.4.1, create the package and register the modules"
status: draft
updated: 2026-12-23
rfc: "0000-devise-two-factor-gem-port"
cluster: two-factor-core
packages: ["devise-two-factor"]
deps: ["rotp-package-setup"]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 1 and 3.

- `vendor/devise-two-factor/v6.4.1/lib/devise-two-factor.rb` (40 lines): accessors `:9-33`, `add_module`
  `:36-40`
- `lib/devise_two_factor/models.rb`, `strategies.rb` (2 lines each) and
  `version.rb` (3)

`packages/devise-passwordless` is the precedent for a Devise extension: its
`namespaces.ts`, `parity.config.ts`, `scripts/ci/sql-lanes.mjs` row and
`vitest.config.ts` rows. `addModule` takes `insertAt`
(`packages/devise/lib/devise.ts:412-427`).

## Acceptance criteria

- [ ] `vendor/sources.ts` has `devise-two-factor` at `v6.4.1` (SHA
      `5e74a938293510d736f1e81c317198f0dba14fa7`), and every guard list a new package
      needs is updated (`pnpm guards` passes).
- [ ] The package's tests run on the SQLite, PostgreSQL and MariaDB lanes.
- [ ] `Devise` has the six accessors with upstream's defaults: `otpSecretLength` 20,
      `otpAllowedDrift` 30, `otpSecretEncryptionKey` null,
      `otpEncryptedAttributeOptions` `{}`, `otpBackupCodeLength` 16,
      `otpNumberOfBackupCodes` 5.
- [ ] `twoFactorAuthenticatable` is first in `Devise.ALL` and
      `twoFactorBackupable` is last.
- [ ] A module whose model or strategy a later story adds is not registered until
      that story lands.
- [ ] Importing the root entry loads neither trailties nor vitest.
