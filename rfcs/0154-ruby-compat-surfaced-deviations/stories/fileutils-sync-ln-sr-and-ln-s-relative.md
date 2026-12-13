---
title: "fileutils-sync-ln-sr-and-ln-s-relative"
status: in-progress
updated: 2026-12-13
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11395
claim: "2026-12-13T15:52:32Z"
assignee: "fileutils-sync-ln-sr-and-ln-s-relative"
blocked-by: null
closed-reason: null
---

## Context

`FileUtils.cp_r` and `.ln_s` have sync ports (`FileUtils.cpR`, `FileUtils.lnS`) from
`fileutils-cp-r-and-ln-s-unported`. `ln_sr` (`vendor/ruby/v3.3.11/lib/fileutils.rb:731-768`)
has only `FileUtils.lnSrAsync` (`packages/ruby-compat/lib/file-utils.ts`), so sync `lnS` does not
take the `relative:` keyword that `fileutils.rb:706-710` forwards to `ln_sr`.

The sync port needs two sync halves beside the async ones: `fu_clean_components`
(`fileutils.rb:2527-2542`, `fuCleanComponentsAsync`) and `File.realdirpath`
(`vendor/ruby/v3.3.11/file.c:4580`, `File.realdirpathAsync`). It was cut from that PR for size.

## Acceptance criteria

- `FileUtils.lnSr(src, dest, { targetDirectory, force, noop, verbose })` is ported sync, with MRI's
  control flow.
- `FileUtils.lnS` takes `relative` and returns `lnSr(...)` when it is truthy.
- A test links under a directory with `relative: true` and reads back the relative target.
