---
title: "bump-ledger-lints-hold-cross-file-pairings"
status: done
updated: 2026-12-11
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11352
claim: "2026-12-11T15:11:04Z"
assignee: "bump-ledger-lints-hold-cross-file-pairings"
blocked-by: null
closed-reason: null
---

## Context

trails#11346 gave the bump ledger one function, `ledgerTsFiles` (`packages/parity/lib/api-compare/bump-ledger.ts`), for "which TS files a ledger row is held at". It covers the convention path (`rubyFileToTs`, `RUBY_FILE_TS_OVERRIDES` included) and the mixin hosts from `rails-api.json`, with the host-file veto. Both `ledgerScope` and `ledgeredTsNames` use it.

A cross-file pairing is still held only by the ratchets. `ledgerScope` adds the TS files `output/body-hashes.json` records for a surviving pair of the row's Ruby file. `ledgeredTsNames` feeds the privates manifest's `ledgered` map for `rails-private-jsdoc` and `unbacked-internal-needs-receipt`, and it cannot do the same. The manifest is built before `compare.ts` writes `body-hashes.json` (`.github/workflows/ci.yml`, `privates-manifest after ruby-api,deprecated`). Neither `rails-api.json` nor the committed `body-pins.json` (`BodyPin` has no `tsFile`) records a TS file.

## Acceptance criteria

- The rails-private lints hold a ledgered pair ported at a cross-file TS file (one only `body-hashes.json` pairs today) as the extra-surface ratchet does. Two ways to get there:
  - record the pairing in a committed artifact, e.g. a `tsFile` on each body pin, written by `body-pins.ts --pin`;
  - build the privates manifest after `compare.ts`.
- `ledgerTsFiles` reads that committed pairing in place of the `paired` argument, and a test holds a cross-file row for the ratchet and both lints.
