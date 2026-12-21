---
title: "Async Dir.foreach so CodeStatistics walks a directory as Rails does"
status: draft
updated: 2026-12-21
rfc: "0348-ruby-compat"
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
closed-reason: null
---

## Context

Rails' `CodeStatistics#calculate_directory_statistics` walks a directory with `Dir.foreach(directory)` (`vendor/rails/v8.1.4.1/railties/lib/rails/code_statistics.rb:90`). ruby-compat's `Dir.foreach` (`packages/ruby-compat/lib/dir.ts:518`) is synchronous only, so trails#11671 ported the walk in `packages/trailties/lib/code-statistics.ts` (`calculateDirectoryStatistics`) as `await Dir.childrenAsync(directory)`. `children` omits `.` / `..`, which `foreach` yields; the result is unchanged only because neither matches the pattern and Rails' `start_with?(".")` guard skips them as directories.

## Acceptance criteria

- [ ] ruby-compat has an async `Dir.foreach` counterpart (as `File.readAsync` / `Dir.childrenAsync` pair their sync forms) yielding every entry, `.` and `..` included, as `dir_foreach` (`vendor/ruby/v3.3.11/dir.c`) does.
- [ ] `calculateDirectoryStatistics` iterates it, so its body reads as Rails' `Dir.foreach` line, and `packages/trailties/test/code-statistics.test.ts` stays green.
