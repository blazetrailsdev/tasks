---
title: "save_page builds and returns a Pathname"
status: draft
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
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

ruby-compat now has a `Pathname` (`packages/ruby-compat/lib/pathname.ts`:
`new`, `==`, `to_s`, `to_path`, `open`, `cleanpath`, `absolute?`, `+`, `join`,
`relative_path_from`), but two Rails callers that return a `Pathname` are still
ported as Strings, and the members they reach (`dirname`, `mkpath`, `exist?`)
are not ported:

- `ActiveSupport::Testing::FileFixtures#file_fixture`
  (`vendor/rails/v8.0.2/activesupport/lib/active_support/testing/file_fixtures.rb:26-33`)
  is `Pathname.new(File.join(file_fixture_path, fixture_name))` followed by
  `path.exist?`. trails (`packages/activesupport/lib/testing/file-fixtures.ts:16-19`)
  returns `File.join(...)` and checks `File.isExist`.
  `activesupport/test/testing/file_fixtures_test.rb:10-13,26-29` asserts
  `assert_kind_of Pathname, path`, which the port can only check as a string.
- `ActionDispatch::TestHelpers::PageDumpHelper#save_page`
  (`vendor/rails/v8.0.2/actionpack/lib/action_dispatch/testing/test_helpers/page_dump_helper.rb:15-21`)
  does `path = Pathname.new(path); path.dirname.mkpath` and returns the
  Pathname. trails (`packages/actionpack/lib/action-dispatch/testing/test-helpers/page-dump-helper.ts`)
  uses `FileUtils.mkdirP(File.dirname(path))` and returns a string.

## Converged so far

Checked against trails `5cb66df290` on 2026-12-14.

- `Pathname#dirname`, `#mkpath` and `#isExist` are ported, `fileFixture` returns a `Pathname`, and `file-fixtures.test.ts:18` asserts the kind.
- `savePage` still takes a string and calls `FileUtils.mkdirP(File.dirname(path))` (`packages/actionpack/lib/action-dispatch/testing/test-helpers/page-dump-helper.ts:53`), under a `BLOCKED:` comment naming this story.

## Acceptance criteria

- [ ] `savePage` is `path = new Pathname(path)`, then `path.dirname().mkpath()`, and returns the `Pathname`, as `page_dump_helper.rb:15-21` does.
- [ ] The `BLOCKED:` comment is removed, and the page-dump tests pass.
