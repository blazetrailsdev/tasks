---
title: "rb-f-require-file-waits-for-another-callers-load"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat", "zeitwerk"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: duplicate of rb-f-require-file-waits-on-load-lock"
---

## Context

MRI's `load_lock` (`vendor/ruby/v3.3.11/load.c:927-950`) answers a `require` of a
feature that is already being loaded in two ways: the thread that is loading it
gets `false` at once (the circular-require arm), and any other thread blocks in
`rb_thread_shield_wait` until the load finishes, then answers `false` if the
feature was provided or retries if the load raised.

`rbFRequireFile` (`packages/ruby-compat/lib/load.ts`) has only the first arm:
`rbFeatureProvided(full)` reads `loadingTable`
(`packages/ruby-compat/lib/loaded-features.ts`) and returns `false` for every
caller, whether or not it is the one loading the file.

trails#11012 made zeitwerk's `Kernel.require` loader arm call the original
require (`vendor/zeitwerk/v2.7.3/lib/zeitwerk/core_ext/kernel.rb:24-31`), and
moved zeitwerk's own in-flight record (`_requiring`, `_held` in
`packages/zeitwerk/lib/core-ext/kernel.ts`) into `autoloadGet`. Autoloads racing
autoloads still wait on that record. A direct `Kernel.require(<autoload path>)`
is no longer recorded, so an `autoloadGet` of the same constant that races it
gets `false` from `rbFRequireFile` and reads the constant before the first load
has finished, where MRI would have blocked it.

Telling "the caller that is loading this file" from "another caller" needs an
async context (`packages/ruby-compat/lib/async-context-adapter.ts`), as
zeitwerk's `_held` uses; its fallback adapter raises on overlapping scopes, so
the wait must not make a concurrent `require` raise on a host with neither
`AsyncLocalStorage` nor `AsyncContext`.

## Acceptance criteria

- `rbFRequireFile` of a feature another caller is loading awaits that load,
  then answers `false` if the feature is in `LOADED_FEATURES` and retries the
  load if it raised, as `load.c:927-950`; the caller that is itself loading
  the feature still gets `false` at once.
- A trails test: `Kernel.require(File.expandPath("user.ts"))` and a concurrent
  `autoloadGet(new Cref(Object, "User"))` both finish with `User` seated, and
  the file is evaluated once. It fails on main as of trails#11012.
- With that in place, zeitwerk's `_requiring` / `_loadingConstant` record in
  `core-ext/kernel.ts` is re-read: whatever the require-level wait now covers
  is deleted.
