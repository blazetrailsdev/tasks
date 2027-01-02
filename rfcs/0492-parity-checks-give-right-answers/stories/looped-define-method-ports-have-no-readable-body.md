---
title: "looped-define-method-ports-have-no-readable-body"
status: in-progress
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12231
claim: "2027-01-02T17:51:49Z"
assignee: "alias-ports-the-extractor-cannot-read-match-on-declare-alone"
blocked-by: null
closed-reason: null
---

## Context

`isGeneratedEntry` in `packages/parity/lib/api-compare/compare.ts` lets a TS `declare` property port a Ruby method that a loop defines (`looped`, set by `process_each_metaprogramming` in `extract-ruby-api.rb`). Such a method has a Ruby body, but the port assigns its own under the same computed key, and `extract-ts-api.ts` ties no body to the name. Its calls are compared with nothing.

Found on trails#12203. The members are `ready?` / `claimed?` / `failed?` of solid-queue's `job/executable.rb`, ten readers of `Fugit::Cron::TimeCursor` in fugit's `cron.rb`, and eight methods of `ViteRuby::CLI::Install` in vite-assets' `cli/install.rb`.

`loopedAliasAssignments` in `extract-ts-api.ts` already unrolls one looped form, an alias assignment.

## Acceptance criteria

- [ ] A prototype assignment under a key computed from a literal-array loop variable records one bodied member per element, with its calls.
- [ ] Those members are compared with the looped Ruby body. Every row this raises is converged or receipted.
- [ ] `looped` is removed from `isGeneratedEntry`, unless a listed port still has no readable form. Each one left is named in the PR.
- [ ] `extract-ts-api.test.ts` covers the looped form.
