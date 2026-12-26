---
title: "ruby-compat: OptionParser throws :terminate and :ambiguous through kernelCatch"
status: draft
updated: 2026-12-26
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/lib/optparse.ts` (after trails#11900) emulates two of MRI's `throw`s with JS
exceptions, although `kernelCatch` / `kernelThrow` (`packages/ruby-compat/lib/kernel-catch.ts`) exist
and the `:prune` catch in the same method already uses them:

- `class Terminate` stands in for `throw :terminate, arg`. MRI wraps the parse loop in
  `argv.unshift(arg) if arg = catch(:terminate) { ... }`
  (`vendor/ruby/v3.3.11/lib/optparse.rb:1635-1636`), and `DefaultList.long['']` throws it (`:1021`).
  A block that calls `kernelThrow("terminate")` gets `UncaughtThrowError` here; in MRI it stops parsing.
  `OptionParser#terminate` and `OptionParser.terminate` (`:1167-1172`) are not ported.
- `OptionMap#complete` throws `AmbiguousOption` itself. MRI's `Completion#complete` does
  `throw :ambiguous, key` (`:467-490`), and `OptionParser#complete` catches it and picks between
  `AmbiguousOption` and `InvalidOption` (`:1858-1868`).

## Acceptance criteria

- `_parseInOrder` wraps its loop in `kernelCatch("terminate", ...)`, and `class Terminate` is deleted.
- `OptionParser#terminate` and the static `terminate` are ported.
- `OptionMap#complete` throws `:ambiguous`, caught in `OptionParser#complete` as in MRI.
- A test shows a block calling `terminate("x")` stops parsing and leaves `x` first in the remaining arguments.
