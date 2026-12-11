---
title: "bump-ledger-holds-a-row-at-one-set-of-ts-files"
status: in-progress
updated: 2026-12-11
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11346
claim: "2026-12-11T13:10:14Z"
assignee: "bump-dry-run-report-lists-every-off-ledger-red"
blocked-by: null
closed-reason: null
---

## Context

trails#11273 gave the bump ledger two derivations of "where is this row's port". `ledgerScope` (`packages/parity/lib/api-compare/bump-ledger.ts`) holds a removed row at the convention path, at its mixin hosts and at every TS file `body-hashes.json` records for the row's Ruby file; the extra-surface ratchet reads it. `ledgeredTsNames` (same file) feeds the privates manifest's `ledgered` map for `rails-private-jsdoc` and `unbacked-internal-needs-receipt`, and uses only `rubyFileToTs` plus mixin hosts, because the manifest is built before `compare.ts` writes `body-hashes.json` (`.github/workflows/ci.yml`, `privates-manifest after ruby-api,deprecated`). So a ledgered pair ported outside its convention path (a `RUBY_FILE_TS_OVERRIDES` or cross-file pairing) is skipped by the ratchet and still reported by the two lints. The v8.1.4.1 dry run had no such row; the reviewer raised it on trails#11273 as non-blocking.

## Acceptance criteria

- One function answers the TS files a ledger row is held at, and both `ledgerScope` and `ledgeredTsNames` use it; it reads no artifact `compare.ts` writes (the pairing comes from `rails-api.json` / the committed `body-pins.json`).
- A test holds a row whose pair lives outside the convention path for the extra-surface ratchet and for both lints.
- The host-file veto (`ledgeredTsNames`' `live`) applies to both readers.
