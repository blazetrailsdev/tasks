---
title: "chat-seed-boot-and-model-shapes-under-ten-seconds"
status: draft
updated: 2026-12-24
rfc: "0262-campfire-port"
cluster: null
packages: []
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

`chat-seed-fewer-calls-per-message` cut the framework cost it could isolate and did not reach
the 10 s target. Ten interleaved pairs of `bin/trails db:seed` in `examples/chat` on a freshly
loaded schema (Node 26.13.0, shared 24-thread box, load 6 to 15): median 14.63 s to 14.06 s,
minimum 13.69 s to 12.87 s. User CPU barely moved (median 23.23 s to 23.06 s).

- In a warmed process the same change takes a message from about 13.7 ms to 11.8 ms (14%). The
  seed ends while V8 is still warming up, so most of that does not show in a full run. Measure
  a candidate with full seeds, not only with a warmed loop.
- Boot was about 4.5 s when last measured, so the target leaves about 5.5 s for everything
  else. `boot-template-enables-compile-cache` and `activestorage-boot-loads-only-configured-services`
  carry the known part of it. About 2,900 module loads and 16,000 resolves remain, mostly
  inside Node's ESM loader.
- Megamorphic load misses in a full seed fell from about 575,000 to 418,000 (`node --log-ic`).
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
