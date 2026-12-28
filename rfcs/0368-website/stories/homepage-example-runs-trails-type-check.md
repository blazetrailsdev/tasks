---
title: "Type-check the homepage example with trails-tsc and drop its generated declarations"
status: draft
updated: 2026-12-28
rfc: "0368-website"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`examples/homepage/package.json:8` type-checks with plain `tsc --noEmit`, so members trails' own type check generates look untyped. trails#11983 therefore hand-declared them: `richTextBody`, static `withRichTextBody` and, through it, `withAttachedCoverImage` in `examples/homepage/app/models/post.ts`, and `post` in `app/models/comment.ts` (`author` on `Post` was already declared). `packages/activerecord-cli/lib/type-virtualization/synthesize.ts:705,757` already emits the rich-text and attachment members, on relations too (fixtures `23-has-attached`, `24-has-rich-text`).

The declarations show on the site: `/loves-rails` prints all of `post.ts` under "Models are typed classes.". The reason `examples/homepage/README.md`, "Type-only declarations", gives for them is also wrong.

`examples/react-native-notes/package.json:13` runs `trails-tsc --noEmit -p tsconfig.json` with a schema file; the homepage example has no schema.

## Acceptance criteria

- `examples/homepage`'s `typecheck` script runs trails' type check instead of plain `tsc`, and passes.
- `Post` and `Comment` drop every `declare` the type check generates, including `richTextBody` and `withRichTextBody`.
- `check:hero` and `check:openapi` still pass, with `hero/errors.json` updated if a line or message moves.
- The README section lists only the declarations that remain, with the right reason.
