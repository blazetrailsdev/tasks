---
title: "Vendor rails-i18n 8.1.2 and create @blazetrails/trails-i18n with TrailsI18n.enabledModules"
status: in-progress
updated: 2026-12-24
rfc: "0422-rails-i18n-gem-port"
cluster: trails-i18n-setup
packages: ["trails-i18n"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11797
claim: "2026-12-24T15:42:03Z"
assignee: "trails-i18n-package-setup"
blocked-by: null
---

## Context

RFC § Design 1. **Part of the smallest useful
slice.** Nearest precedent: `packages/devise-i18n` (its `package.json`,
`parity.config.ts` and CI entries) and the `devise-i18n` entry at
`vendor/sources.ts:1689`.

Upstream files, in `vendor/rails-i18n/v8.1.2/`:

- `lib/rails-i18n.rb` (1 line), which only requires the next one and gets no file of its
  own
- `lib/rails_i18n.rb` (11 lines): `enabled_modules`, `enabled_modules=`

## Acceptance criteria

- [ ] `vendor/sources.ts` and `sources.lock.json` pin `rails-i18n` at `v8.1.2`, commit
      `b49ac83fa703287d36070a1c26118f84a7f0b596`, with the paths in RFC § Design 1.
- [ ] `packages/trails-i18n` exists, is published, and depends on `@blazetrails/i18n`,
      `activesupport`, `ruby-compat` and `trailties`. It is in CI, the parity gates and
      `vitest.config.ts`; `pnpm guards` is green.
- [ ] `exports` includes `./package.json`, which
      `pagy-localizes-through-the-trails-i18n-package` reads.
- [ ] `TrailsI18n.enabledModules` starts as an empty `Set`, and assigning an array makes
      it a `Set` of that array.
- [ ] `NOTICE` carries the gem's MIT notice.
- [ ] `parity:api` and `parity:test` report the package. Files not ported yet are
      recorded against the story that ports them.
