---
title: "save_page builds and returns a Pathname"
status: draft
updated: 2026-12-07
rfc: "0291-actionpack"
cluster: null
packages: ["actionpack"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`ActionDispatch::TestHelpers::PageDumpHelper#save_page`
(`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/testing/test_helpers/page_dump_helper.rb:15-21`)
does `path = Pathname.new(path)`, then `path.dirname.mkpath`, and returns the Pathname. trails'
`savePage` (`packages/actionpack/lib/action-dispatch/testing/test-helpers/page-dump-helper.ts:47-56`)
calls `FileUtils.mkdirP(File.dirname(path))` and returns a string, under a `BLOCKED:` comment naming this
story. Nothing blocks it now: ruby-compat's `Pathname` has `dirname`, `mkpath` and `isExist`, and
`fileFixture`, the other caller this story listed, already returns a `Pathname`.

Checked against trails `296bd62ad9` on 2026-12-28.

## Acceptance criteria

- [ ] `savePage` is `path = new Pathname(path)`, then `path.dirname().mkpath()`, and returns the `Pathname`, as `page_dump_helper.rb:15-21` does.
- [ ] The `BLOCKED:` comment is removed, and the page-dump tests pass.
