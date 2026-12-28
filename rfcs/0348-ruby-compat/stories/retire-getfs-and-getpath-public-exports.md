---
title: "Retire getFs/getPath from ruby-compat's public exports onto File/Dir"
status: ready
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`unexempt-file-and-dir-from-core-class-receivers` (RFC 0135) is done
(trails#7462). One of its acceptance criteria was: "`getFs()` and `getPath()`
are deleted from ruby-compat's public exports". They are still exported from
`packages/ruby-compat/lib/fs-adapter.ts`, and both carry
`@noRailsEquivalent CONVERGEABLE retire-getfs-and-getpath-public-exports`.
Surfaced by trails#8004 and re-pointed here by
`retire-convergeable-receipts-citing-done-stories`.

43 files under `packages/*/lib` still call one of them. 12 are ruby-compat's own, which may keep importing
from `./fs-adapter.js`. The other 31 are in app-parity (6), trails-tsc (5), zeitwerk (5), thor (4),
vite-plugin-trails (4), parity (2), browser-runtime, devise, devise-i18n, i18n and trailties (1 each).
actionpack, activesupport and activerecord `lib/` no longer call them. Where the caller has a
Ruby original, it spells this through `File` / `Dir` / `FileUtils`.

## Acceptance criteria

- Every caller reaches the filesystem through ruby-compat's `File` / `Dir`
  (the Ruby receiver its Rails line uses), and `getFs` / `getPath` leave the
  public exports with their receipts. The `FsAdapter` / `PathAdapter` types
  stay for backends.
- Split by package if the LOC ceiling needs it.
