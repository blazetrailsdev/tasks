---
title: "Struct.new keyword_init and rb_struct_initialize_m's keyword arm"
status: in-progress
updated: 2026-12-05
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11164
claim: "2026-12-05T18:05:50Z"
assignee: "grapheme-clusters-port-mri-grapheme-rules"
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/lib/struct.ts` `Struct.new(...memberNames)` ports `rb_struct_s_def` (`vendor/ruby/v3.3.11/struct.c:643`) without its trailing `keyword_init:` option, and `rbStructInitialize` ports `rb_struct_initialize_m` (`struct.c:742`) without the keyword-argument arm. In Ruby, `Struct.new(:a, :b, keyword_init: true).new(a: 1, b: 2)` assigns by name, and an unknown keyword raises `ArgumentError "unknown keywords: c"`. With `keyword_init: nil` (the default), a sole Hash argument is also taken as keywords. compat-fuzz `struct-methods` (trails#11112) cannot cover this arm.

## Acceptance criteria

- [ ] `Struct.new` accepts a trailing `{ keywordInit }` option, as `rb_struct_s_def` reads it, and the class answers `keyword_init?`.
- [ ] `rbStructInitialize` takes the keyword arm in `rb_struct_initialize_m`'s branch order, raising the same `ArgumentError` messages.
- [ ] A `keyword_init` arm is added to `fuzz/specs/struct-methods.ts` and matches 2,000 cases at seed 5.
