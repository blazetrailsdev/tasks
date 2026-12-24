---
title: "Chat: db:seed runs in under 10 seconds, through boot time and per-class model shapes"
status: closed
updated: 2026-12-24
rfc: "0262-campfire-port"
cluster: null
packages: ["activerecord", "activesupport", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-24T15:47:18Z"
assignee: "chat-seed-boot-and-model-shapes-under-ten-seconds"
blocked-by: null
closed-reason: "FALSIFIED: the 10 s criterion cannot be met. A throwaway build with every boot lever on, including the compile and resolve caches ruled out with bootsnap, still took a median 13.0 s (15.0 s before, three interleaved seeds, 2026-12-24). The levers the ruling allows save about 0.3 s, and the time after boot has no hot spot to remove. The operator chose to close it on these numbers, which are recorded in the story."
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
- About 54,200 JS calls per message remain (54,658 before that work). `AttributeSet#[]`
  (`packages/activemodel/lib/attribute-set.ts`, Rails
  `vendor/rails/v8.1.4.1/activemodel/lib/active_model/attribute_set.rb:15-17`) makes 320 of them.
- `Relation#clone` copies about 25 fields through `rbObjClone`
  (`packages/ruby-compat/lib/include.ts`), about 5% of a message.

### Measured on 2026-12-24 (Node 26.13.0, shared 24-thread box)

The operator handed this story back on 2026-12-24 with no code shipped: the one large lever found
is a boot cache, and bootsnap is ruled "permanent: not ported" (`packages/trailties/CLAUDE.md`
§ "A Gemfile is a package.json"). `boot-template-enables-compile-cache` meets the same ruling.

- Prototype boot cache: Node's compile cache plus a `module.registerHooks` resolve hook that keys
  relative specifiers by target URL and bare ones by the nearest `package.json` / `node_modules`
  directory (4,328 of 15,625 resolves reach Node). Three interleaved full seeds, before and after:
  15.80 / 13.65 / 14.12 s and 13.07 / 12.37 / 12.25 s, median 14.1 s and 12.3 s. The first after
  run started with a cold compile cache. It still misses 10 s by about 2.3 s.
- Boot alone (`bin/trails runner null`) was 4.1 to 4.8 s, and about 2.8 to 3.7 s with a similar hook
  and a compile cache.
- With that cache on, the profile after the first 5.5 s holds 8.3 s. The largest self times are
  SQLite step 509 ms, SQLite prepare 306 ms, `_plainDataClone` 164 ms
  (`packages/ruby-compat/lib/include.ts`) and `rbObjClass` 107 ms; everything else is under 100 ms
  apart from V8's own `(program)` and garbage collection and one libvips function.
- One bcrypt hash costs about 280 ms and image variants about 720 ms of the main thread.
  `vips.concurrency(1)` cut user CPU by about 4.5 s and the wall time by 0.2 s in a single pair,
  which is within the noise.
- `--no-lazy-feedback-allocation`, `--max-lazy` and `--single-threaded-gc` did not help (one run each).

### Second measurement on 2026-12-24: the target is out of reach

Same box and Node version, `main` at trails `0e137c6d5e`. The operator chose to close the story on
these numbers.

- Ceiling: a throwaway build with Node's compile cache, a resolve cache answering nearly every
  ESM resolve, no cloud SDKs loaded, and the `dist` change below. Three interleaved full seeds,
  before and after: 15.45 / 14.27 / 14.98 s and 14.26 / 12.44 / 12.97 s, median 15.0 s and 13.0 s.
  Boot alone was 2.3 to 2.8 s with it.
- The levers the bootsnap ruling allows save about 0.3 s: `bin/trails runner null`, median of six
  interleaved pairs, 4.50 s and 4.16 s with both of these on:
  - Active Storage loads no cloud SDK (`activestorage-boot-loads-only-configured-services`).
  - A `{"type":"module"}` `package.json` in the `dist` of 89 packages. Node 26 parses the nearest
    `package.json`'s whole `exports` map again on every ESM resolve to a `.js` file (`getPackageScopeConfig`
    in `internal/modules/package_json_reader`), and a boot makes about 16,300 resolves. Packages
    that import themselves by name (`tzinfo`, `activestorage` and others) break under it, and its
    effect on bundlers' `sideEffects` handling was not checked.
- After boot a CPU profile holds 10.9 s of main-thread time. SQLite (step and prepare) is about
  1.3 s and image variants about 0.7 s. No other function has more than 2% of it as self time.

## Acceptance criteria

- [ ] `bin/trails db:seed` in `examples/chat` on a freshly loaded development schema finishes
      in under 10 seconds
- [ ] The speedup is in the framework, not in the seed bypassing models
- [ ] The PR body gives before and after times from interleaved full seed runs
