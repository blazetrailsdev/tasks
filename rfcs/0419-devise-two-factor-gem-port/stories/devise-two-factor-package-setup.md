---
title: "devise-two-factor: vendor 6.4.1, create the package and register the modules"
status: in-progress
updated: 2026-12-25
rfc: "0419-devise-two-factor-gem-port"
cluster: two-factor-core
packages: ["devise-two-factor"]
deps: ["rotp-package-setup"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11831
claim: "2026-12-25T00:32:43Z"
assignee: "devise-two-factor-package-setup"
blocked-by: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 1 and 3.

- `vendor/devise-two-factor/v6.4.1/lib/devise-two-factor.rb` (40 lines): accessors `:9-33`
- `lib/devise_two_factor/models.rb`, `strategies.rb` (2 lines each) and
  `version.rb` (3)

`packages/devise-passwordless` is the precedent for a Devise extension: its
`namespaces.ts`, `parity.config.ts`, `scripts/ci/sql-lanes.mjs` row and
`vitest.config.ts` rows.

## Acceptance criteria

- [ ] `vendor/sources.ts` has `devise-two-factor` at `v6.4.1` (SHA
      `5e74a938293510d736f1e81c317198f0dba14fa7`), and every guard list a new package
      needs is updated (`pnpm guards` passes).
- [ ] The package's tests run on the SQLite, PostgreSQL and MariaDB lanes.
- [ ] `Devise` has the six accessors with upstream's defaults: `otpSecretLength` 20,
      `otpAllowedDrift` 30, `otpSecretEncryptionKey` null,
      `otpEncryptedAttributeOptions` `{}`, `otpBackupCodeLength` 16,
      `otpNumberOfBackupCodes` 5.
- [ ] Neither module is registered yet: `devise-two-factor-authenticatable-model` and
      `devise-two-factor-backupable` each call `addModule` for their own.
- [ ] Importing the root entry loads neither trailties nor vitest.
