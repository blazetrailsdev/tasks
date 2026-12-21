---
title: "tzinfo: split the static tzinfo/data import so bundles do not carry every zone"
status: draft
updated: 2026-12-21
rfc: "0231-tzinfo-to-parity"
cluster: null
packages: []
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

trails#11681 (`tzinfo-data-source-loaded-at-boot`) reaches `@blazetrails/tzinfo/data` through a static import from `packages/tzinfo/lib/index.ts:2`. The generated `dist/tzinfo-data/load-path.js` (`scripts/generate-tzinfo-data.ts`) imports all ~600 definition modules eagerly and `rbProvide`s each one. In Ruby, `require 'tzinfo/data'` loads only the indexes, and `RubyDataSource#require_definition` (`vendor/tzinfo/v2.0.6/lib/tzinfo/data_sources/ruby_data_source.rb`, `require_data`) requires one zone's file when that zone is first looked up.

Measured cost: `import { Base } from "@blazetrails/activerecord"` bundles to 6.63 MB minified / 1.72 MB gzip, against 4.98 / 1.43 MB without the data (+33% / +20%). `scripts/package-size/measure.ts` marks `@blazetrails/tzinfo/data` external (an operator decision, 2026-12-21), so the budget no longer sees this growth.

The operator's static-import ruling (2026-12-20) allows splitting the data into per-region modules later "if it matters".

## Acceptance criteria

- [ ] The tz definitions are split so a bundle that imports tzinfo does not carry every zone, while `Timezone.get` still answers synchronously (for example per-region entries that `rbProvide` their features, imported by the regions an app names).
- [ ] The `external` in `scripts/package-size/measure.ts` is removed, and `bundle:Base` is within its baseline's tolerance.
