---
title: "tooling: gate parity:api:extra's inlined-module-bodies report at zero for activerecord"
status: closed
updated: 2026-12-28
rfc: "0332-parity"
cluster: placement
packages:
  - "parity"
  - "activerecord"
deps:
  [
    "activerecord-core-initialize-body-inlined-in-base-constructor",
    "activerecord-relocate-query-methods-bodies-inlined-in-relation",
    "activerecord-relocate-callbacks-bodies-inlined-in-base",
    "activerecord-relocate-pg-schema-statements-bodies-inlined-in-adapter",
    "activerecord-relocate-core-bodies-inlined-in-base",
    "activerecord-relocate-persistence-model-schema-counter-cache-bodies",
    "activerecord-relocate-remaining-base-hosted-inlined-bodies",
    "activerecord-relocate-adapter-hosted-inlined-bodies",
    "activerecord-relocate-relation-type-and-association-inlined-bodies",
    "activerecord-deduplicable-deduplicated-and-unary-minus",
  ]
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Duplicate of inlined-from-bucket-enroll-all: checked at trails 296bd62ad9. The gate exists: parity:api:extra:gate holds a rowless package's inlined-from count at 0 (packages/parity/lib/api-compare/extra-surface-mark.ts:179 INLINED_FROM_PACKAGES), and arel is held by it. activerecord is left out only by exempt.inlinedFromBucket in packages/activerecord/parity.config.ts:13, whose receipt names inlined-from-bucket-enroll-all; that story converges the remaining activerecord rows and deletes the exemption."
---

## Context

The inlined-from report is printed by `parity:api:extra` and gates nothing, so a burned-down count can
grow back unseen. Once the eight `activerecord-relocate-*` stories land it should read 0 for activerecord;
this story makes it a hard zero in `lint-extra-surface-ratchet.ts` for rowless packages (activerecord,
and arel/activemodel once they go rowless).

## Acceptance criteria

- [ ] `parity:api:extra:gate` fails when a rowless package reports an inlined-from body, with a test.
- [ ] CLAUDE.md step 4 mentions the inlined dimension in one sentence.

## Verification

```bash
pnpm parity:api:extra --package activerecord && pnpm parity:api:moves && pnpm parity:api:extra:gate && pnpm lint --fix
```
