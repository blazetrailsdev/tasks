---
title: "pnpm lint: the Rails error manifest accepts a bare raise in a class-level block"
status: closed
updated: 2027-01-01
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Duplicate of bare-raise-scan-throws-on-raise-inside-class-level-block, which takes over its criteria in tasks#504."
---

## Context

`pnpm lint` can stop before linting, in its `prelint` step `scripts/build-rails-error-manifest.ts:139`:

`vendor/rails/v8.1.4.1/activesupport/lib/active_support/json/encoding.rb: bare raise of SystemStackError outside any method`

The raise is `encoding.rb:175`, inside the block given to `::JSON::Coder.new` for the constant `CODER` in
`JSONGemCoderEncoder`. `scanPackageBareRaises` treats a bare raise in class-level code as an error.
It was reproduced twice in one worktree at trails#11696 (ruby 3.3.11), while CI's lint jobs passed on the same
commit. Why CI does not hit it was not investigated.

## Acceptance criteria

- The reason CI passes where a worktree fails is known, and both run the same scan.
- `pnpm lint` reaches eslint in a fresh worktree with the vendored Rails 8.1.4.1.
- The scan handles a bare raise in a class-level block, with a test, and does not skip the file.
