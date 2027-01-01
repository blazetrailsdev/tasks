---
title: "file-store-lock-file-rechecks-a-replaced-entry"
status: closed
updated: 2027-01-01
rfc: "0299-activesupport"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "The recheck arm in FileStore#lockFile was removed in trails#12116 before merge, after the operator asked why it does not just match Rails. lockFile now mirrors activesupport/lib/active_support/cache/file_store.rb:149-160, so there is nothing to converge."
---

## Context

`FileStore#lock_file` (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/cache/file_store.rb:147-159`) locks the entry file it opened, and the block then replaces that file through `File.atomic_write` (`file_store.rb:125-130`). A waiter that opened the file before the replacement gets its lock on the replaced inode, while a later opener locks the new one, so both run at once and an increment is lost.

Checked on 2026-12-31 with ActiveSupport 8.1.4.1 and ruby 3.3.11: two processes that each call `increment("counter")` 100 times left the counter at 101, 138 and 134 in three runs, not 200.

trails did not show this while `File#flock` was a lock file named after the path. With a real `flock(2)` it lost increments too (195 of 200), and "does not lose concurrent increments" (`packages/activesupport/test/cache/file-store-atomic-write.trails.test.ts:55`) failed. The story that added the real lock required that test to stay green, so `lockFile` (`packages/activesupport/lib/cache/file-store.ts`) has an arm Rails does not: once it has the lock, it starts again if the path now names another file.

## Acceptance criteria

- One of these, as the operator decides:
  - Rails changes `lock_file` upstream, and `lockFile` follows it.
  - The arm goes, and the trails-only test asserts only what Rails guarantees.
  - The arm stays by a ruling, and its receipt becomes `PERMANENT`.
- The `@inventedArm` receipt on `lockFile` no longer names this story.
