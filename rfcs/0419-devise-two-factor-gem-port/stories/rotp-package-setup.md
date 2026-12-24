---
title: "rotp: vendor 6.4.0, create the package and port Base32"
status: in-progress
updated: 2026-12-24
rfc: "0419-devise-two-factor-gem-port"
cluster: rotp
packages: ["rotp"]
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11801
claim: "2026-12-24T15:24:05Z"
assignee: "rotp-package-setup"
blocked-by: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 1 and 8. rotp is not
vendored and has no package.

- `lib/rotp.rb` (10 lines), `lib/rotp/version.rb` (3), `lib/rotp/base32.rb` (76)
- `spec/lib/rotp/base32_spec.rb` (81 lines, 9 examples)

`packages/jwt` is the precedent for a gem package with almost no dependencies.
`SecureRandom.randomBytes` is in `packages/ruby-compat/lib/secure-random.ts`.

## Acceptance criteria

- [ ] `vendor/sources.ts` has `rotp` at `v6.4.0` (SHA
      `50be75c5214cac20d9a39b59c30e48b738ee09a3`), and `LICENSES.md`, the lockfiles
      and every guard list a new package needs are updated (`pnpm guards` passes).
- [ ] `@blazetrails/rotp` builds, with a `parity.config.ts` and `mirrors` entry.
- [ ] `Base32.decode` returns a `Uint8Array` and `encode` takes one. Neither turns
      bytes into a string on the way.
- [ ] Decoding ignores `=` and case, and raises `Base32Error` with upstream's
      message for any other character, space included.
- [ ] `random` and `randomBase32` keep upstream's lengths:
      `randomBase32(strLen)` asks for `floor(strLen * 5 / 8)` bytes.
- [ ] Every byte value from 0 to 255, and random input of 1 to 64 bytes, survives
      `encode` then `decode`.
- [ ] All 9 examples pass under their upstream names.
