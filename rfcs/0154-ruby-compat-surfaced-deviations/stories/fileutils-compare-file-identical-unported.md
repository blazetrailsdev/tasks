---
title: "ruby-compat: FileUtils.compare_file / identical? unported"
status: in-progress
updated: 2026-12-09
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11313
claim: "2026-12-09T22:40:52Z"
assignee: "bcrypt-calibrate-equal-costs-under-load"
blocked-by: null
closed-reason: null
---

## Context

Thor's `directory_spec.rb` helper `exists_and_identical?` (`vendor/thor/v1.3.2/spec/actions/directory_spec.rb:28-36`)
calls `FileUtils.identical?(source, destination)`, an alias of `FileUtils.compare_file`
(`vendor/ruby/v3.3.11/lib/fileutils.rb`, `compare_file` / `identical?` / `cmp`). ruby-compat's
`FileUtils` (`packages/ruby-compat/lib/file-utils.ts`) has no `compare_file`, so
`packages/thor/lib/actions/directory.test.ts` (trails#9464) compares `File.read` contents instead.

## Converged so far

Checked against trails `68bf2aeacf` on 2026-12-01.

- probe: FileUtils.compareFileAsync exists.
- isIdentical does not, and thor/test/actions/directory.test.ts:70 still compares File.read.

## Acceptance criteria

- [ ] ruby-compat ports `FileUtils.compare_file` (async twin `compareFileAsync` where async fs is required)
      with its `identical?` / `cmp` aliases, as in `fileutils.rb`: size check, then a chunked byte compare.
- [ ] `directory.test.ts`'s `isExistsAndIdentical` calls `FileUtils.isIdentical(source, destination)`, as Thor does.
