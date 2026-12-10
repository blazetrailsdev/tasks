---
title: "bun-stdio-truncated-on-exit"
status: in-progress
updated: 2026-12-09
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11313
claim: "2026-12-09T22:40:52Z"
assignee: "bcrypt-calibrate-equal-costs-under-load"
blocked-by: null
closed-reason: null
---

## Context

trails#10881 made the Node process adapter write stdout and stderr blocking (`proc.stdout._handle?.setBlocking?.(true)`, `packages/ruby-compat/lib/process-adapter.ts`, the node adapter builder). MRI writes fd 1 and 2 blocking (`vendor/ruby/v3.3.11/io.c`), so `Kernel#exit` never drops written output. Without blocking writes, `process.exit()` discards writes still queued for a pipe whose reader is slow. That truncated `bin/trails initializers` output on CI (red-27989f31).

Bun goes through the same builder, but its `process.stdout` has no `_handle.setBlocking`, and it truncates the same way. Writing 4000 lines through `process.stdout.write`, then calling `process.exit()`, piped to `(sleep 1; wc -l)`, gives 1295 lines on Bun.

## Acceptance criteria

- On Bun, output written through ruby-compat's `stdout` / `stderr` and then `exit()` reaches a slow pipe reader in full (the 4000-line reproduction above prints 4000).
- A trails test fails on the current adapter and passes with the fix.
