---
title: "RelationScopes augmentations by package name and by file do not merge"
status: in-progress
updated: 2026-12-29
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12027
claim: "2026-12-29T14:45:40Z"
assignee: "editor-plugin-reports-a-promise-as-a-view-condition"
blocked-by: null
closed-reason: null
---

## Context

Two augmentations of `RelationScopes` in one TypeScript program do not merge when one names
`@blazetrails/activerecord` and the other names the module file, and members of one are then
missing with no error at the augmentation itself.

- `packages/activerecord/lib/relation.ts` declares `RelationScopes`; `lib/index.ts` re-exports it.
- Downstream packages augment the package name: `packages/discard/lib/model.ts`,
  `packages/kaminari/lib/activerecord/active-record-model-extension.ts`,
  `packages/solid-queue/lib/record.ts`.
- activerecord's own test models augment the file: `declare module "../../lib/relation.js"` in
  `packages/activerecord/test/models/account.ts`, `post.ts` and eight others.
- `packages/activerecord/test/support/use-fixtures.ts` reaches those models, so any downstream
  test that imports it loses the package-name members.

Seen in trails#11940. In a file that imports `packages/discard/lib/discard.ts`, `r.discardAll()`
on a `Relation` type-checks. Adding
`import "../../../activerecord/test/models/account.js"` or the `use-fixtures.js` import gives
`TS2339: Property 'discardAll' does not exist on type 'Relation<...>'`. A second package-name
augmentation in that program also reports `TS2428: All declarations of 'RelationScopes' must have
identical type parameters`. `packages/discard/test/support/with-model.ts` avoids the import by
opening its own transaction, so discard is not blocked.

## Acceptance criteria

- One test program can import `use-fixtures.js` and a package that augments `RelationScopes`
  through `@blazetrails/activerecord`, and sees the members of both augmentations.
- A type test covers it.
- activerecord's test models keep their scope typings.
