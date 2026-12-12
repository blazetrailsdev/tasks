---
title: "Size and sequence the dependent-source bumps the Rails 8.1.4.1 lock and gemspecs move"
status: claimed
updated: 2026-12-12
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: post-flip
packages: [parity]
deps: [flip-the-rails-ref-to-v8-1-4-1]
deps-rfc: []
est-loc: 0
priority: null
pr: null
claim: "2026-12-12T00:29:11Z"
assignee: "converge-8-1-test-fixtures-and-models"
blocked-by: null
closed-reason: null
---

## Context

RFC § 3, and RFC 0191's `size-and-sequence-the-dependent-source-bumps`, which
this repeats. The 8.1.4.1 lock resolves 16 compared sources past trails' refs
(listed in § 3); the gemspecs add `json` and `action_text-trix` and drop
`benchmark`.

## Acceptance criteria

- [ ] Each target tag is confirmed upstream (`git ls-remote --tags`) and to be
      what `vendor/rails/v8.1.4.1/Gemfile.lock` resolves.
- [ ] `pnpm parity:bump:dry-run` runs for each source and its report is
      committed.
- [ ] The owner is asked, with the reports in hand, whether any source stops
      short of the 8.1 lock's version, and whether `action_text-trix` is
      vendored or served by the npm `trix`; the answers go into the RFC.
- [ ] One story per source that moves is filed in this RFC, smallest first,
      each naming its tag and SHA.
