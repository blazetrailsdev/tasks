---
title: "tzinfo: load each zone definition on first use"
status: in-progress
updated: 2026-12-21
rfc: "0231-tzinfo-to-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11690
claim: "2026-12-21T22:34:43Z"
assignee: "tzinfo-data-split-per-region"
blocked-by: null
closed-reason: null
---

## Context

trails#11681 reaches `@blazetrails/tzinfo/data` through a static import (`packages/tzinfo/lib/index.ts:2`). The generated `load-path.js` (`scripts/generate-tzinfo-data.ts`) imports all ~600 definition modules eagerly and `rbProvide`s each one.

In Ruby, `require 'tzinfo/data'` loads only the version file. `RubyDataSource#initialize` requires the two indexes, and `#require_definition` requires one zone's file when that zone is first looked up (`vendor/tzinfo/v2.0.6/lib/tzinfo/data_sources/ruby_data_source.rb`, `require_data`).

Measured at trails `2a88604a16` on Node 26.13 (busy machine, 6 runs each):

| `import` of tzinfo    | Time       | Heap  |
| --------------------- | ---------- | ----- |
| without the zone data | 196-308 ms | 12 MB |
| with it               | 705-942 ms | 22 MB |

It also grows `import { Base } from "@blazetrails/activerecord"` from 4.98 to 6.63 MB minified (1.43 to 1.72 MB gzip). `scripts/package-size/measure.ts` marks the data `external`, so the budget does not see it.

### Operator decision (2026-12-21): load each zone on first use

This replaces the "every definition module already loaded" part of the 2026-12-20 ruling. `Timezone.get` stays synchronous in any process, booted or not. Node can load an ES module synchronously through `createRequire` when it has no top-level `await`, as `packages/sqlite3/lib/engine/node-sqlite.ts` does for `node:sqlite`. With `tzinfo.js` loaded first, one definition module loaded that way takes 1-5 ms and the two indexes together about 12 ms.

## Acceptance criteria

- [ ] On Node, importing tzinfo evaluates no definition module. The indexes load when `RubyDataSource` is constructed, and a definition loads on the first lookup of its zone, from `requireData` as in Ruby.
- [ ] `Timezone.get` answers synchronously with no `await` and no boot step, in the workspace, in a generated app and in an app built with `trails build`.
- [ ] A bundle with no filesystem (`packages/browser-runtime`) still works: it imports the zones it needs, or the full set, through an explicit entry that `rbProvide`s them.
- [ ] A test asserts that importing tzinfo loads no definition, and that looking up one zone loads only that zone (and its link target).
- [ ] The `external` in `scripts/package-size/measure.ts` is removed, and `bundle:Base` is within its baseline's tolerance.
- [ ] The PR states the import time before and after.
