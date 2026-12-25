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
that names the files left. So `NAMES_ITS_MRI_SOURCE` in
`packages/parity/lib/api-compare/extra-surface.ts` passes that text in
`ruby-compat`, and in a package that re-exports the member, and nowhere else.

## Acceptance criteria

- [ ] Every `@noRailsEquivalent PERMANENT` in `packages/ruby-compat` has nothing
      after the token. Its MRI citation stays in the same comment, outside the tag,
      where `blazetrails/ruby-compat-needs-mri-citation` still finds it.
- [ ] The PR that converts the last file also deletes `NAMES_ITS_MRI_SOURCE` and
      `buildReport`'s `namesMriSource`.
- [ ] `pnpm parity:api:extra:gate` passes.
