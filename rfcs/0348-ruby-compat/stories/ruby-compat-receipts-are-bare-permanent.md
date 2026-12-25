---
title: "ruby-compat's @noRailsEquivalent receipts are a bare PERMANENT"
status: draft
updated: 2026-12-25
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat", "parity"]
deps: []
deps-rfc: []
est-loc: 1000
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A `@noRailsEquivalent` receipt is `PERMANENT` alone or `CONVERGEABLE <story-id>`
(`receiptDefect` in `packages/parity/lib/api-compare/missing-rails-call-tags.ts`,
RFC 0423). About 1,330 receipts in `packages/ruby-compat` put text after
`PERMANENT`: what the member ports, and in about 730 of them its
`vendor/ruby/<file>:<line>` citation, which
`blazetrails/ruby-compat-needs-mri-citation` requires in the comment. Rewriting
them is about 2,600 changed lines, over the size ceiling of the PR that added the
check and of any one PR: ship as many files as fit, and file the rest as a story
that names the files left. So `noRailsEquivalentReason` in
`packages/parity/lib/api-compare/extract-ts-api.ts` reads a ruby-compat receipt as
the bare token (`NAMES_ITS_MRI_SOURCE`), and `RUBY_COMPAT_PROSE_RECEIPTS` in
`lint-missing-rails-call-reasons.ts` holds how many there are, 1,348 at the start.

## Acceptance criteria

- [ ] Every `@noRailsEquivalent PERMANENT` in `packages/ruby-compat` has nothing
      after the token. Its MRI citation stays in the same comment, outside the tag,
      where `blazetrails/ruby-compat-needs-mri-citation` still finds it.
- [ ] Each PR lowers `RUBY_COMPAT_PROSE_RECEIPTS` to the number left. The one that
      converts the last file deletes it, `proseReceipts` and `NAMES_ITS_MRI_SOURCE`.
- [ ] `pnpm parity:api:reasons` passes.
- [ ] `pnpm parity:api:extra:gate` passes.
