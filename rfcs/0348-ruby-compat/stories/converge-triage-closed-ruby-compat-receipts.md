---
title: "converge-triage-closed-ruby-compat-receipts"
status: draft
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps:
  - retire-getfs-and-getpath-public-exports
  - secure-random-random-number-remaining-arms
  - ruby-compat-kernel-at-exit
  - ruby-compat-logger-log-device-file-arms
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

# Converge the three receipts whose stories were triage-closed

## Context

On 2026-12-18 four ruby-compat stories were closed as "triage" while their
`CONVERGEABLE` receipts were still in the tree, which red
`scripts/stale-story-references.test.ts` (Repo Checks) on every PR. They were
reopened; this story drives them to a real landing so each closes as done.

- `retire-getfs-and-getpath-public-exports`: `@noRailsEquivalent CONVERGEABLE`
  on `getFs` / `getPath`, `packages/ruby-compat/lib/fs-adapter.ts:570` and `:578`.
- `secure-random-random-number-remaining-arms`: `@noRailsEquivalent CONVERGEABLE`
  on `randomNumber`, `packages/ruby-compat/lib/secure-random.ts:115`
  (`Random::Formatter#random_number`, `vendor/ruby/v3.3.11/random.c:1375`).
- `ruby-compat-kernel-at-exit`: `@missingRailsCall at_exit — CONVERGEABLE`,
  `packages/solid-queue/lib/supervisor/pidfile.ts:68`.
- `ruby-compat-logger-log-device-file-arms`: eight `CONVERGEABLE` receipts in
  `packages/ruby-compat/lib/logger/log-device.ts` (lines 13, 14, 53, 54, 70, 82, 116, 117).

## Acceptance criteria

- [ ] Each of the four stories is converged in a PR that removes its receipt and
      lands with `tasks done <id> --pr trails#N`; none is closed without converging.
- [ ] `scripts/stale-story-references.test.ts` stays green throughout.
- [ ] No receipt is moved to another register or re-labelled `PERMANENT` without an
      operator ruling.
