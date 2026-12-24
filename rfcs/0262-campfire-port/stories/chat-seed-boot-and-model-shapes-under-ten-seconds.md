---
title: "Chat: db:seed runs in under 10 seconds, through boot time and per-class model shapes"
status: draft
updated: 2026-12-24
rfc: "0262-campfire-port"
cluster: null
packages: ["activerecord", "activesupport", "ruby-compat"]
deps:
  - boot-template-enables-compile-cache
  - activestorage-boot-loads-only-configured-services
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`chat-seed-fewer-calls-per-message` cut framework work per message but did not change how long
the seed takes. Six interleaved pairs of `bin/trails db:seed` in `examples/chat` on a freshly
loaded schema (Node 26.13.0, shared 24-thread box, each pair started at a load under 12): median
14.28 s before and 14.25 s after.

- In a warmed process the same change takes a message from a median of 15.4 ms to 13.6 ms. The
  seed ends while V8 is still warming up, so that gain does not show in a full run. Judge a
  candidate by full seeds, not by a warmed loop.
- Memoizing `rbObjClass`, `class_search_ancestor` and the plain-copy test in ruby-compat was
  tried and dropped: no measurable difference even in the warmed loop.
- Boot was about 4.5 s when last measured, so the target leaves about 5.5 s for everything
  else. `boot-template-enables-compile-cache` and `activestorage-boot-loads-only-configured-services`
  carry the known part of it. About 2,900 module loads and 16,000 resolves remain, mostly
  inside Node's ESM loader.
- Megamorphic load misses were about 575,000 in a full seed before that work (`node --log-ic`).
  About 1,080 (hidden class, name) pairs miss 150 or more times each. They come from
  each model class and each relation class having its own hidden class, read on the class side
  (`packages/activerecord/lib/model-schema.ts`, `packages/activesupport/lib/class-attribute.ts`)
  and on the relation value readers (`packages/activerecord/lib/relation/query-methods.ts`).
- About 53,000 JS calls per message remain. `AttributeSet#[]`
  (`packages/activemodel/lib/attribute-set.ts`, Rails
  `vendor/rails/v8.1.4.1/activemodel/lib/active_model/attribute_set.rb:15-17`) makes 320 of them.
- `Relation#clone` copies about 25 fields through `rbObjClone`
  (`packages/ruby-compat/lib/include.ts`), about 5% of a message.

## Acceptance criteria

- [ ] `bin/trails db:seed` in `examples/chat` on a freshly loaded development schema finishes
      in under 10 seconds
- [ ] The speedup is in the framework, not in the seed bypassing models
- [ ] The PR body gives before and after times from interleaved full seed runs
