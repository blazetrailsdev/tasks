---
title: "DisableJoinsAssociationRelation#limit and two nokogiri overrides emit .d.ts that fails tsc without skipLibCheck"
status: in-progress
updated: 2026-12-07
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11211
claim: "2026-12-07T00:24:18Z"
assignee: "example-app-typecheck-without-skiplibcheck"
blocked-by: null
closed-reason: null
---

## Context

Running `tsc` over `examples/browser-sqlite` (`web/tsconfig.json`) without `skipLibCheck`, with `ESNext.Temporal` added to its `lib`, still fails in the published declarations. Besides the CollectionProxy/Relation conflict that `example-app-typecheck-without-skiplibcheck` already tracks, three overrides fail. Each is silenced in source by `@ts-expect-error`, and that comment does not survive into `dist/*.d.ts`:

- `activerecord/dist/disable-joins-association-relation.d.ts`: `limit(value): Promise<T[]>` is not assignable to `Relation#limit(): Relation<T>`. In Rails, `DisableJoinsAssociationRelation#limit` returns `records.take(value)`, an Array (rails v8.0.5.2 `activerecord/lib/active_record/disable_joins_association_relation.rb:13-15`). The deviation comes from the static type system, so the fix is the declaration shape, not the behaviour.
- `nokogiri/dist/xml/dtd.d.ts`: `DTD#attributes` (`Record<string, AttributeDecl>`) is not assignable to `XmlNode#attributes`.
- `nokogiri/dist/html5/document-fragment.d.ts`: the static `parse(input, encoding?, options?)` does not match the base `parse(tags, options?)`.

## Acceptance criteria

- `tsc --noEmit` over `examples/browser-sqlite` without `skipLibCheck` reports none of these three, and none is resolved by a cast.
- Rails' return values and call shapes are kept: `limit` on a disable-joins relation still yields the records.
