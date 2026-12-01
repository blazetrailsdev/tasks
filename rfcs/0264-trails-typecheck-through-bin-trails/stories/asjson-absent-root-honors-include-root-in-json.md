---
title: "asjson-absent-root-honors-include-root-in-json"
status: blocked
updated: 2026-11-29
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps:
  - record-constructor-typed-as-own-class
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-11-29T13:58:42Z"
assignee: "asjson-absent-root-honors-include-root-in-json"
blocked-by: "waits on record-constructor-typed-as-own-class: an instance's constructor is typed typeof Base, so includeRootInJson is never statically known"
closed-reason: null
---

## Context

`ActiveModel::Serializers::JSON#as_json` (`vendor/rails/v8.0.5.2/activemodel/lib/active_model/serializers/json.rb:96-106`) wraps the hash in `{ root => hash }` when `options[:root]` is absent and the class's `include_root_in_json` is set. trails#10883 types an absent `root` as the unwrapped `SerializedJson` (`Rooted` in `packages/activerecord/lib/serialization.ts`), as RFC 0261 § Design 2 specifies. So a class with `includeRootInJson = true` gets a wrong type, and `packages/activerecord/test/cases/json-serialization.trails.test.ts:47` casts to work around it.

## Acceptance criteria

- [ ] An absent `root` on a class whose `includeRootInJson` is statically `true` types as `{ [modelName.element]: J }`, or as `Record<string, unknown>` where the element name isn't statically known. A class without the flag keeps the unwrapped `J`.
- [ ] The cast in `json-serialization.trails.test.ts:47` is removed.
