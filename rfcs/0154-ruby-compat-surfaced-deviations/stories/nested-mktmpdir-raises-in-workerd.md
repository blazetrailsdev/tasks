---
title: "Dir.mktmpdir inside a temporary directory raises in workerd, whose directories report mode 0666"
status: draft
updated: 2026-12-14
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found in trails#11421. workerd reports mode 0666 for `/tmp` and its `chmod` is a no-op.
`packages/ruby-compat/lib/fs-adapter.ts` (`withExecutable`) answers 01777 for `/tmp` itself and
leaves every other path's mode as workerd reports it.

`Dir.mktmpdir`'s block form raises `ArgumentError` "parent directory is world writable but not
sticky" where the parent is world-writable without the sticky bit
(`vendor/ruby/v3.3.11/lib/tmpdir.rb:99-104`), and `Dir.tmpdir` skips such a directory (`:38`).
Ruby creates a temporary directory with 0700, so a `mktmpdir` inside another one works there. In
workerd the outer directory is expected to still report 0666, so the inner `mktmpdir` should raise.
This was read from the source and has not been reproduced in workerd.

## Acceptance criteria

- [ ] Run a `Dir.mktmpdir` inside another one's directory in workerd (`wrangler dev`), and record the
      mode `File.stat` answers for the outer directory. If it does not raise, close as `FALSIFIED:`.
- [ ] If it raises, a directory made under workerd's `/tmp` answers the mode it was created with, so
      the nested `mktmpdir` yields and is removed, as in Ruby.
- [ ] A directory outside `/tmp` keeps the mode workerd reports.
